import { Pencil, Trash } from "lucide-react";

type EntityType = "book" | "author" | "genre";

type EntityCardProps = {
  type: EntityType;
  title: string;
  metadata: string[];
  onEdit?: () => void;
  onDelete?: () => void;
};

const entityStyles = {
  book: { label: "Boek", color: "bg-book" },
  author: { label: "Auteur", color: "bg-author" },
  genre: { label: "Genre", color: "bg-genre" },
};

export default function EntityCard({
  type,
  title,
  metadata,
  onEdit,
  onDelete,
}: EntityCardProps) {
  const entity = entityStyles[type];

  return (
    <article className="relative flex min-h-[256px] flex-col overflow-hidden rounded-xl border-2 border-ink bg-white p-6 shadow-hard transition-transform hover:-translate-y-1">
        <div
            className={`absolute right-0 top-0 size-14 ${entity.color}`}
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
        />
        <svg
            className="pointer-events-none absolute right-0 top-0 size-14"
            viewBox="0 0 56 56"
            fill="none"
        >
            <path d="M0 0L56 56" stroke="var(--color-ink)" strokeWidth="2" />
        </svg>

        <div className="relative z-10 flex flex-1 flex-col">
            <span
            className={`w-fit rounded-full border-2 border-ink px-3 py-1 font-mono text-xs uppercase ${entity.color}`}
            >
            {entity.label}
            </span>

            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            {title}
            </h2>

            <div className="mt-4 grid gap-2 text-ink-soft">
            {metadata.map((item, index) => (
                <p key={`${index}-${item}`}>{item}</p>
            ))}
            </div>

            <div className="mt-auto flex justify-end gap-2 border-t-2 border-line pt-4">
                <button
                type="button"
                onClick={onEdit}
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-white shadow-hard-sm"
                >
                <Pencil size={20} strokeWidth={2.25}/>
                </button>

                <button
                type="button"
                onClick={onDelete}
                className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-coral-soft shadow-hard-sm"
                >
                <Trash size={20} strokeWidth={2.25}/>
                </button>
            </div>
        </div>
    </article>
    );
}