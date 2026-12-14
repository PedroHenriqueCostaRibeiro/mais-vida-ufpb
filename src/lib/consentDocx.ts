import { organsLine, type ConsentTerm } from "./consentTerm";

export async function exportConsentDocx(term: ConsentTerm): Promise<Blob> {
  const {
    AlignmentType,
    Document,
    Packer,
    Paragraph,
    Table,
    TableCell,
    TableRow,
    TextRun,
    WidthType,
  } = await import("docx");

  const para = (
    text: string,
    opts: {
      bold?: boolean;
      italics?: boolean;
      center?: boolean;
      after?: number;
    } = {},
  ) =>
    new Paragraph({
      alignment: opts.center ? AlignmentType.CENTER : undefined,
      spacing: { after: opts.after ?? 160 },
      children: [new TextRun({ text, bold: opts.bold, italics: opts.italics })],
    });

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: term.fields.map(
      (f) =>
        new TableRow({
          children: [
            new TableCell({
              width: { size: 35, type: WidthType.PERCENTAGE },
              children: [para(f.label, { bold: true, after: 60 })],
            }),
            new TableCell({
              width: { size: 65, type: WidthType.PERCENTAGE },
              children: [para(f.value, { after: 60 })],
            }),
          ],
        }),
    ),
  });

  const doc = new Document({
    sections: [
      {
        children: [
          para(term.header, { center: true }),
          para(term.title, { bold: true, center: true, after: 240 }),
          para(term.notice, { italics: true }),
          para(term.legalBasis),
          table,
          para("", { after: 120 }),
          para(organsLine(term.organs)),
          ...term.clauses.flatMap((c) => [
            para(c.title, { bold: true, after: 60 }),
            para(c.text),
          ]),
          para("", { after: 480 }),
          ...term.signatures.flatMap((s) => [
            para("______________________________________", { after: 40 }),
            para(s, { after: 360 }),
          ]),
        ],
      },
    ],
  });
  return Packer.toBlob(doc);
}
