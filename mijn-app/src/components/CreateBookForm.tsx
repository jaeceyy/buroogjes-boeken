import { useEffect, useState, type FormEvent } from "react";
import { createBook, getChoices, type Book, type Choice } from "../api/books";
import TextInput from "./default_input";
import Button from "./button";

type CreateBookFormProps = {
  onCreated: (book: Book) => void;
  onCancel: () => void;
  accessToken?: string;
};

export default function CreateBookForm({
  onCreated,
  onCancel,
  accessToken,
}: CreateBookFormProps) {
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
    if (saving || !options) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const year = String(form.get("year") ?? "");

    if (!name) {
      setError("Vul een titel in.");
      return;
    }

    setError("");
    setSaving(true);

    try {
      const book = await createBook({
        name,
        year: year === "" ? null : Number(year),
        author_id: Number(form.get("author_id")),
        genre_ids: form.getAll("genre_ids").map(Number),
      }, accessToken);

      onCreated(book);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Boek opslaan mislukt.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 grid gap-4 rounded-xl border-2 border-ink bg-white p-6 shadow-hard"
    >
      <h2 className="font-display text-2xl font-semibold">Nieuw boek</h2>

      <TextInput label="Titel" name="name" maxLength={255} required />

      {options ? (
        <>
          <label className="grid gap-2">
            Auteur
            <select
              name="author_id"
              defaultValue=""
              required
              className="rounded-xl border-2 border-ink bg-white px-4 py-3"
            >
              <option value="" disabled>Kies een auteur</option>
              {options.authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="grid gap-2">
            Genre
            <select
                name="genre_ids"
                defaultValue=""
                required
                className="rounded-xl border-2 border-ink bg-white px-4 py-3"
            >
                <option value="" disabled>Kies een genre</option>
                {options.genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                    {genre.name}
                </option>
                ))}
            </select>
            </label>
            <TextInput label="Jaar" name="year" type="number" min={0} step={1} />
        </div>
        </>
      ) : (
        !error && <p>Auteurs en genres laden…</p>
      )}

      {error && <p role="alert">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={saving || !options}>
          {saving ? "Opslaan…" : "Opslaan"}
        </Button>
        <Button type="button" variant="logout" onClick={onCancel} disabled={saving}>
          Annuleren
        </Button>
      </div>
    </form>
  );
}