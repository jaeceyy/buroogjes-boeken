import { useState, type FormEvent } from "react";
import { updateGenre, type Genre } from "../api/genres";
import TextInput from "./default_input";
import Button from "./button";

type Props = {
  genre: Genre;
  onUpdated: () => void;
  onCancel: () => void;
  accessToken?: string;
};

export default function UpdateGenreForm({ genre, onUpdated, onCancel, accessToken }: Props) {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();

    if (!name) {
      setError("Vul een naam in.");
      return;
    }

    setSaving(true);
    setError("");

    try {
    await updateGenre(genre.id, { name, description: description || null }, accessToken);
    onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Genre opslaan mislukt.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
    <TextInput label="Naam" name="name" defaultValue={genre.name} maxLength={255} required />
    <TextInput label="Beschrijving" name="description"
    defaultValue={genre.description ?? ""} maxLength={500} />

      {error && <p role="alert">{error}</p>}

      <div className="flex flex-wrap justify-end gap-3">
        <Button type="button" variant="logout" onClick={onCancel} disabled={saving}>
          Annuleren
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? "Opslaan…" : "Opslaan"}
        </Button>
      </div>
    </form>
  );
}