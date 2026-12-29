import { Fragment } from "react";

const MARK = /(\*\*[^*\n]+\*\*|<u>[^\n]+?<\/u>|(?<![\p{L}\d_])_[^_\n]+_(?![\p{L}\d_]))/u;

/** Elan redaktorunun işarələri: **qalın**, _kursiv_, <u>altdan xətt</u>. HTML heç vaxt birbaşa çıxarılmır. */
export function RichText({ text, className }: { text: string; className: string }) {
  return (
    <p className={`${className} break-words whitespace-pre-line`}>
      {text.trim().split(MARK).map((part, i) =>
        i % 2 === 0 ? <Fragment key={i}>{part}</Fragment>
          : part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong>
          : part.startsWith("<u>") ? <u key={i}>{part.slice(3, -4)}</u>
          : <em key={i}>{part.slice(1, -1)}</em>,
      )}
    </p>
  );
}
export const plainText = (text: string) => text.replace(/\*\*|<\/?u>/g, "").replace(/\s+/g, " ").trim();
