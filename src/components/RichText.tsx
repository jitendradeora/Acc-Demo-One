/** Renders body lines: "## " lines become <h2>, the rest paragraphs. */
export function RichText({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) =>
        line.startsWith('## ') ? <h2 key={i}>{line.slice(3)}</h2> : <p key={i}>{line}</p>,
      )}
    </>
  );
}
