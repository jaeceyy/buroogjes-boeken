import { useEffect, useId, useRef, useState } from "react";
import { Trash } from "lucide-react";

type DeleteModalProps = {
  itemName: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export default function DeleteModal({
  itemName,
  onClose,
  onConfirm,
}: DeleteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, []);

  async function handleConfirm() {
    if (deleting) return;

    setDeleting(true);
    setError("");

    try {
      await onConfirm();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verwijderen mislukt.");
      setDeleting(false);
    }
  }

  const buttonClass =
    "inline-flex items-center justify-center gap-2 rounded-full border-2 " +
    "border-ink px-5 py-2 font-bold text-ink disabled:opacity-60";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        if (!deleting) onClose();
      }}
      className="fixed inset-0 m-auto h-fit max-h-[90dvh] w-11/12 max-w-[460px] overflow-y-auto rounded-xl border-2 border-ink bg-white p-6 text-center text-ink shadow-hard backdrop:bg-black/55 sm:p-10"
    >
      <div className="flex flex-col items-center gap-6">
        <span
          aria-hidden="true"
          className="grid size-16 place-items-center rounded-full border-2 border-ink bg-coral"
        >
          <Trash size={28} />
        </span>

        <h2 id={titleId} className="font-display text-4xl font-semibold">
          Weet je het zeker?
        </h2>

        <p id={descriptionId} className="text-ink-soft">
          Wil je “{itemName}” uit de collectie verwijderen?
        </p>

        {error && <p role="alert">{error}</p>}

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className={`${buttonClass} bg-white`}
          >
            Nee, toch niet
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={deleting}
            className={`${buttonClass} bg-coral shadow-hard-sm`}
          >
            <Trash size={18} aria-hidden="true" />
            {deleting ? "Verwijderen…" : "Ja, verwijder"}
          </button>
        </div>
      </div>
    </dialog>
  );
}