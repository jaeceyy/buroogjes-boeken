import { useEffect, useId, useRef, type ReactNode } from "react";

const variants = {
  book:   { label: "Boek",   badge: "bg-book",   corner: "fill-book" },
  author: { label: "Auteur", badge: "bg-author", corner: "fill-author" },
  genre:  { label: "Genre",  badge: "bg-genre",  corner: "fill-genre" },
};

type EntityModalProps = {
  entity: keyof typeof variants;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export default function EntityModal({
  entity,
  title,
  onClose,
  children,
}: EntityModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const style = variants[entity];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto h-fit max-h-[90dvh] w-11/12 max-w-[600px] overflow-y-auto rounded-xl border-2 border-ink bg-white p-6 text-left text-ink shadow-hard backdrop:bg-black/55 sm:p-10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 56 56"
        className="pointer-events-none absolute right-0 top-0 size-14"
      >
        <path d="M0 0H56V56Z" className={style.corner} />
        <path d="M0 0L56 56" stroke="var(--color-ink)" strokeWidth="2" />
      </svg>

      <span
        className={`inline-block rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-medium uppercase ${style.badge}`}
      >
        {style.label}
      </span>

      <h2 id={titleId} className="mt-2 mb-6 font-display text-4xl font-semibold">
        {title}
      </h2>

      {children}
    </dialog>
  );
}