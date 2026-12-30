import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resumeData } from "../src/data/resume-data.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_PATH = path.resolve(__dirname, "..", "public", "resume.pdf");

// Standard Adobe AFM glyph widths (per 1000 units) for Helvetica and Helvetica-Bold.
const HELV_W = {
  " ": 278, "!": 278, '"': 355, "#": 556, "$": 556, "%": 889, "&": 667, "'": 191, "(": 333, ")": 333,
  "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278, "0": 556, "1": 556, "2": 556, "3": 556,
  "4": 556, "5": 556, "6": 556, "7": 556, "8": 556, "9": 556, ":": 278, ";": 278, "<": 584, "=": 584,
  ">": 584, "?": 556, "@": 1015, A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722,
  I: 278, J: 500, K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611,
  U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611, "[": 278, "\\": 278, "]": 278, "^": 469, _: 556,
  "`": 333, a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500,
  l: 222, m: 833, n: 556, o: 556, p: 556, q: 556, r: 333, s: 500, t: 278, u: 556, v: 500, w: 722,
  x: 500, y: 500, z: 500, "{": 334, "|": 260, "}": 334, "~": 584,
  "\u2013": 556, "\u2014": 1000, "\u2022": 350, "\u00b7": 278,
};

const HELV_B_W = {
  " ": 278, "!": 333, '"': 474, "#": 556, "$": 556, "%": 889, "&": 722, "'": 238, "(": 333, ")": 333,
  "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278, "0": 556, "1": 556, "2": 556, "3": 556,
  "4": 556, "5": 556, "6": 556, "7": 556, "8": 556, "9": 556, ":": 333, ";": 333, "<": 584, "=": 584,
  ">": 584, "?": 611, "@": 975, A: 722, B: 722, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722,
  I: 278, J: 556, K: 722, L: 611, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611,
  U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611, "[": 333, "\\": 278, "]": 333, "^": 584, _: 556,
  "`": 333, a: 556, b: 611, c: 556, d: 611, e: 556, f: 333, g: 611, h: 611, i: 278, j: 278, k: 556,
  l: 278, m: 889, n: 611, o: 611, p: 611, q: 611, r: 389, s: 556, t: 333, u: 611, v: 556, w: 778,
  x: 556, y: 556, z: 500, "{": 389, "|": 280, "}": 389, "~": 584,
  "\u2013": 556, "\u2014": 1000, "\u2022": 350, "\u00b7": 278,
};

// Map common Unicode punctuation outside ISO-8859-1 to WinAnsiEncoding byte values.
const WINANSI_MAP = new Map([
  ["\u2013", 0x96], // en-dash
  ["\u2014", 0x97], // em-dash
  ["\u2018", 0x91], // left single quote
  ["\u2019", 0x92], // right single quote
  ["\u201c", 0x93], // left double quote
  ["\u201d", 0x94], // right double quote
  ["\u2022", 0x95], // bullet
  ["\u2026", 0x85], // ellipsis
]);

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_X = 48.0;
const BOTTOM_MARGIN = 40.0;
const CONTENT_W = PAGE_W - 2 * MARGIN_X;

// Colors matching the portfolio (dark navy, restrained indigo, slate grays)
const NAVY = [0.09, 0.125, 0.2]; // #172033
const INDIGO = [0.31, 0.275, 0.898]; // #4F46E5
const SLATE = [0.278, 0.333, 0.412]; // #475569
const MUTED = [0.392, 0.455, 0.545]; // #64748B
const RULE = [0.796, 0.835, 0.882]; // #CBD5E1
const BODY = [0.145, 0.184, 0.247]; // #252F3F

function textWidth(text, fontKey, size) {
  const widths = fontKey === "F2" ? HELV_B_W : HELV_W;
  let total = 0;
  for (const ch of text) {
    total += widths[ch] ?? 556;
  }
  return (total * size) / 1000;
}

function encodeWinAnsi(text) {
  const bytes = [];
  for (const ch of text) {
    const code = WINANSI_MAP.get(ch) ?? ch.codePointAt(0);
    if (code === undefined || code > 0xff) {
      throw new Error(`Unsupported PDF WinAnsi character "${ch}" (U+${code?.toString(16).toUpperCase()})`);
    }
    if (code === 0x5c || code === 0x28 || code === 0x29) {
      bytes.push(0x5c); // escape \, (, )
    }
    bytes.push(code);
  }
  return Buffer.from(bytes);
}

function escapePdfAscii(str) {
  return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text, fontKey, size, maxW) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (textWidth(candidate, fontKey, size) <= maxW) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

class PDFBuilder {
  constructor() {
    this.cmds = [];
    this.annots = [];
    this.y = PAGE_H - 48.0;
  }

  rgbFill([r, g, b]) {
    this.cmds.push(Buffer.from(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`, "ascii"));
  }

  rgbStroke([r, g, b]) {
    this.cmds.push(Buffer.from(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG`, "ascii"));
  }

  drawLine(x1, y1, x2, y2, width, color) {
    this.rgbStroke(color);
    this.cmds.push(
      Buffer.from(`${width.toFixed(2)} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`, "ascii"),
    );
  }

  drawText(x, y, text, fontKey, size, color) {
    this.rgbFill(color);
    this.cmds.push(
      Buffer.concat([
        Buffer.from(`BT /${fontKey} ${size.toFixed(2)} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (`, "ascii"),
        encodeWinAnsi(text),
        Buffer.from(") Tj ET", "ascii"),
      ]),
    );
  }

  drawTextRight(rightX, y, text, fontKey, size, color) {
    this.drawText(rightX - textWidth(text, fontKey, size), y, text, fontKey, size, color);
  }

  addLink(x1, y1, x2, y2, uri) {
    this.annots.push({ rect: [x1, y1, x2, y2], uri });
  }

  drawSectionHeading(title, spaceBefore = 16.0) {
    this.y -= spaceBefore;
    this.drawText(MARGIN_X, this.y, title.toUpperCase(), "F2", 10.0, NAVY);
    const ruleY = this.y - 4.5;
    this.drawLine(MARGIN_X, ruleY, PAGE_W - MARGIN_X, ruleY, 0.75, RULE);
    this.y = ruleY - 14.5;
  }

  drawWrapped(text, x, maxW, fontKey, size, lineH, color) {
    for (const line of wrapText(text, fontKey, size, maxW)) {
      this.drawText(x, this.y, line, fontKey, size, color);
      this.y -= lineH;
    }
  }

  drawBullet(text, size = 10.0, lineH = 15.0) {
    const bulletX = MARGIN_X + 6.0;
    const textX = MARGIN_X + 17.0;
    const maxW = PAGE_W - MARGIN_X - textX;
    this.drawText(bulletX, this.y, "\u2022", "F2", size, INDIGO);
    for (const line of wrapText(text, "F1", size, maxW)) {
      this.drawText(textX, this.y, line, "F1", size, BODY);
      this.y -= lineH;
    }
  }

  drawBulletLink(label, display, uri, size = 9.5, lineH = 13.5) {
    const bulletX = MARGIN_X + 6.0;
    const textX = MARGIN_X + 17.0;
    const prefix = `${label}: `;
    const prefixW = textWidth(prefix, "F1", size);
    const linkW = textWidth(display, "F1", size);
    this.drawText(bulletX, this.y, "\u2022", "F2", size, INDIGO);
    this.drawText(textX, this.y, prefix, "F1", size, BODY);
    this.drawText(textX + prefixW, this.y, display, "F1", size, INDIGO);
    this.addLink(textX + prefixW, this.y - 2.0, textX + prefixW + linkW, this.y + size, uri);
    this.y -= lineH;
  }

  buildBuffer(metadata) {
    const contentStream = Buffer.concat([...this.cmds.map((c) => Buffer.concat([c, Buffer.from("\n", "ascii")]))]);

    const objects = [
      Buffer.alloc(0), // 1 Catalog
      Buffer.alloc(0), // 2 Pages
      Buffer.from("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>", "ascii"), // 3
      Buffer.from("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>", "ascii"), // 4
      Buffer.from("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>", "ascii"), // 5
      Buffer.concat([
        Buffer.from(`<< /Length ${contentStream.length} >>\nstream\n`, "ascii"),
        contentStream,
        Buffer.from("endstream", "ascii"),
      ]), // 6
    ];

    const addObj = (buf) => {
      objects.push(buf);
      return objects.length;
    };

    const annotIds = this.annots.map(({ rect, uri }) => {
      const [x1, y1, x2, y2] = rect;
      return addObj(
        Buffer.from(
          `<< /Type /Annot /Subtype /Link /Rect [${x1.toFixed(2)} ${y1.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}] ` +
            `/Border [0 0 0] /A << /Type /Action /S /URI /URI (${escapePdfAscii(uri)}) >> >>`,
          "ascii",
        ),
      );
    });

    const annotsEntry = annotIds.length ? ` /Annots [${annotIds.map((id) => `${id} 0 R`).join(" ")}]` : "";
    const pageId = addObj(
      Buffer.from(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] ` +
          `/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> ` +
          `/Contents 6 0 R${annotsEntry} >>`,
        "ascii",
      ),
    );

    objects[0] = Buffer.from("<< /Type /Catalog /Pages 2 0 R >>", "ascii");
    objects[1] = Buffer.from(`<< /Type /Pages /Kids [${pageId} 0 R] /Count 1 >>`, "ascii");

    const infoId = addObj(
      Buffer.from(
        `<< /Title (${escapePdfAscii(metadata.title)}) /Author (${escapePdfAscii(metadata.author)}) ` +
          `/Subject (${escapePdfAscii(metadata.subject)}) >>`,
        "ascii",
      ),
    );

    const parts = [Buffer.from([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a])];
    let offset = parts[0].length;
    const offsets = [0];

    objects.forEach((body, idx) => {
      offsets.push(offset);
      const header = Buffer.from(`${idx + 1} 0 obj\n`, "ascii");
      const footer = Buffer.from("\nendobj\n", "ascii");
      parts.push(header, body, footer);
      offset += header.length + body.length + footer.length;
    });

    const xrefPos = offset;
    const xrefLines = [`xref\n0 ${objects.length + 1}\n`, "0000000000 65535 f \n"];
    for (let i = 1; i < offsets.length; i++) {
      xrefLines.push(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }
    xrefLines.push(
      `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info ${infoId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`,
    );
    parts.push(Buffer.from(xrefLines.join(""), "ascii"));

    return Buffer.concat(parts);
  }
}

function generateResumePdf(data) {
  const pdf = new PDFBuilder();

  // Header
  pdf.y -= 8;
  pdf.drawText(MARGIN_X, pdf.y, data.fullName.toUpperCase(), "F2", 23.0, NAVY);
  pdf.y -= 18;
  pdf.drawText(MARGIN_X, pdf.y, data.title, "F2", 10.5, INDIGO);
  pdf.y -= 14.5;
  pdf.drawText(MARGIN_X, pdf.y, data.location, "F1", 9.5, SLATE);
  pdf.y -= 13.5;

  const contacts = [
    ...(data.contact.phone
      ? [{ label: data.contact.phone, uri: `tel:${data.contact.phone.replace(/\s+/g, "")}` }]
      : []),
    { label: data.contact.email, uri: `mailto:${data.contact.email}` },
    { label: data.contact.linkedinDisplay, uri: data.contact.linkedinUrl },
    { label: data.contact.githubDisplay, uri: data.contact.githubUrl },
    ...(data.contact.portfolioUrl && data.contact.portfolioDisplay
      ? [{ label: data.contact.portfolioDisplay, uri: data.contact.portfolioUrl }]
      : []),
  ];
  const contactSize = 9.0;
  const sep = "  |  ";
  const sepW = textWidth(sep, "F1", contactSize);
  let cx = MARGIN_X;
  contacts.forEach((contact, idx) => {
    const w = textWidth(contact.label, "F1", contactSize);
    if (cx > MARGIN_X && cx + w > PAGE_W - MARGIN_X) {
      pdf.y -= 13.0;
      cx = MARGIN_X;
    }
    pdf.drawText(cx, pdf.y, contact.label, "F1", contactSize, SLATE);
    pdf.addLink(cx, pdf.y - 2.0, cx + w, pdf.y + contactSize, contact.uri);
    cx += w;
    if (idx < contacts.length - 1) {
      const nextW = textWidth(contacts[idx + 1].label, "F1", contactSize);
      if (cx + sepW + nextW <= PAGE_W - MARGIN_X) {
        pdf.drawText(cx, pdf.y, sep, "F1", contactSize, MUTED);
        cx += sepW;
      } else {
        cx = PAGE_W;
      }
    }
  });

  pdf.y -= 12.0;
  pdf.drawLine(MARGIN_X, pdf.y, PAGE_W - MARGIN_X, pdf.y, 1.25, NAVY);

  // Profile
  pdf.drawSectionHeading("Profile", 17.0);
  pdf.drawWrapped(data.profile, MARGIN_X, CONTENT_W, "F1", 9.6, 13.8, BODY);

  // Education
  pdf.drawSectionHeading("Education", 15.0);
  pdf.drawText(MARGIN_X, pdf.y, `${data.education.university}, ${data.education.city}`, "F2", 10.2, NAVY);
  pdf.drawTextRight(PAGE_W - MARGIN_X, pdf.y, data.education.duration, "F2", 9.6, SLATE);
  pdf.y -= 14.5;
  pdf.drawText(MARGIN_X, pdf.y, data.education.degree, "F3", 9.6, BODY);
  pdf.y -= 13.8;
  pdf.drawText(MARGIN_X, pdf.y, data.education.cgpa, "F1", 9.6, BODY);
  pdf.y -= 13.8;

  // Technical Skills
  pdf.drawSectionHeading("Technical Skills", 15.0);
  for (const group of data.skills) {
    const label = `${group.category}: `;
    const lw = textWidth(label, "F2", 9.6);
    pdf.drawText(MARGIN_X, pdf.y, label, "F2", 9.6, NAVY);
    pdf.drawWrapped(group.items.join(", "), MARGIN_X + lw, CONTENT_W - lw, "F1", 9.6, 13.8, BODY);
    pdf.y -= 2.5;
  }

  // Projects
  pdf.drawSectionHeading("Projects", 14.0);
  data.projects.forEach((project, idx) => {
    pdf.drawText(MARGIN_X, pdf.y, project.title, "F2", 10.2, NAVY);
    const titleW = textWidth(project.title, "F2", 10.2);
    pdf.drawText(MARGIN_X + titleW, pdf.y, `  |  ${project.subtitle}`, "F1", 9.5, SLATE);
    pdf.y -= 13.5;

    const techLabel = `${project.technologiesLabel}: `;
    const techW = textWidth(techLabel, "F2", 9.3);
    pdf.drawText(MARGIN_X, pdf.y, techLabel, "F2", 9.3, SLATE);
    pdf.drawWrapped(project.technologies.join(", "), MARGIN_X + techW, CONTENT_W - techW, "F1", 9.3, 13.0, SLATE);
    pdf.y -= 1.5;

    for (const bullet of project.bullets) {
      pdf.drawBullet(bullet, 9.5, 13.5);
    }

    if (project.liveUrl && project.liveDisplay) {
      pdf.drawBulletLink(project.liveLabel ?? "Live Website", project.liveDisplay, project.liveUrl, 9.5, 13.5);
    }

    if (idx < data.projects.length - 1) {
      pdf.y -= 8.5;
    }
  });

  // Certifications
  pdf.drawSectionHeading("Certifications", 14.0);
  for (const cert of data.certifications) {
    pdf.drawText(MARGIN_X + 6.0, pdf.y, "\u2022", "F2", 9.6, INDIGO);
    pdf.drawText(MARGIN_X + 17.0, pdf.y, cert.title, "F2", 9.6, NAVY);
    const titleW = textWidth(cert.title, "F2", 9.6);
    pdf.drawText(MARGIN_X + 17.0 + titleW, pdf.y, ` \u2014 ${cert.organization}`, "F1", 9.6, BODY);
    pdf.drawTextRight(PAGE_W - MARGIN_X, pdf.y, cert.date, "F1", 9.4, SLATE);
    pdf.y -= 15.5;
  }

  if (pdf.y < BOTTOM_MARGIN) {
    throw new Error(
      `Resume content overflowed the single A4 page (final baseline Y = ${pdf.y.toFixed(2)}pt, minimum = ${BOTTOM_MARGIN.toFixed(2)}pt). ` +
        "Shorten text or adjust spacing in scripts/generate-resume.mjs so it stays on one page.",
    );
  }

  const buffer = pdf.buildBuffer({
    title: `${data.fullName} - Resume`,
    author: data.fullName,
    subject: data.title,
  });

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, buffer);

  console.log(
    `Generated ${path.relative(process.cwd(), OUTPUT_PATH)} (${buffer.length} bytes, 1 page A4, bottom baseline Y=${pdf.y.toFixed(2)}pt)`,
  );
}

try {
  generateResumePdf(resumeData);
} catch (error) {
  console.error("Failed to generate resume PDF:", error instanceof Error ? error.message : error);
  process.exit(1);
}
