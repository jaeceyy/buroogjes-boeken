import { useEffect, useState, type FormEvent } from "react";
import { getChoices, updateBook, type Book, type Choice } from "../api/books";
import TextInput from "./default_input";
import Button from "./button";

type UpdateBookFormProps = {
  book: Book;
  onUpdated: () => void;
  onCancel: () => void;
  accessToken?: string;
};

export default function UpdateBookForm({
  book,
  onUpdated,
  onCancel,
  accessToken,
}: UpdateBookFormProps) {
  const [options, setOptions] = useState<{
    authors: Choice[];
    genres: Choice[];
  } | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      getChoices("authors", controller.signal),
      getChoices("genres", controller.signal),
    ])
      .then(([authors, genres]) => setOptions({ authors, genres }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Laden mislukt.");
        }
      });

    return () => controller.abort();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!options || saving) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const year = String(form.get("year") ?? "");

    if (!name) {
      setError("Vul een titel in.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await updateBook(book.id, {
        name,
        year: year === "" ? null : Number(year),
        author_id: Number(form.get("author_id")),
        genre_ids: form.getAll("genre_ids").map(Number),
      }, accessToken);

      onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Boek bijwerken mislukt.");
    } finally {
      setSaving(false);
    }
  }

  const selectClass = "w-full rounded-xl border-2 border-ink bg-white px-4 py-3";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <TextInput
        label="Titel"
        name="name"
        defaultValue={book.name}
        maxLength={255}
        required
      />

      {options && (
        <>
          <label className="grid gap-2">
            Auteur
            <select
              name="author_id"
              defaultValue={book.author.id}
              className={selectClass}
              required
            >
              {options.authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              Genres
              <select
                name="genre_ids"
                multiple
                defaultValue={book.genres.map((genre) => String(genre.id))}
                className={selectClass}
                required
              >
                {options.genres.map((genre) => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </select>
            </label>

            <TextInput
              label="Jaar"
              name="year"
              type="number"
              min={0}
              step={1}
              defaultValue={book.year ?? ""}
            />
          </div>
        </>
      )}

      {!options && !error && <p>Auteurs en genres laden…</p>}
      {error && <p role="alert">{error}</p>}

      <div className="flex flex-wrap justify-end gap-3">
        <Button type="button" variant="logout" onClick={onCancel} disabled={saving}>
          Annuleren
        </Button>
        <Button type="submit" disabled={saving || !options}>
          {saving ? "Opslaan…" : "Opslaan"}
        </Button>
      </div>
    </form>
  );
}