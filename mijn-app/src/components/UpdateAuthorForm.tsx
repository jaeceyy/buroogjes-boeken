import { useState, type FormEvent } from "react";
import { updateAuthor, type Author } from "../api/authors";
import TextInput from "./default_input";
import Button from "./button";

type Props = {
  author: Author;
  onUpdated: () => void;
  onCancel: () => void;
  accessToken?: string;
};

export default function UpdateAuthorForm({ author, onUpdated, onCancel, accessToken }: Props) {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const birthYear = Number(form.get("birth_year"));

    if (!name) {
      setError("Vul een naam in.");
      return;
    }

    setSaving(true);
    setError("");

    try {
    await updateAuthor(author.id, { name, birth_year: birthYear }, accessToken);
    onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Auteur opslaan mislukt.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
        <TextInput label="Naam" name="name" defaultValue={author.name} maxLength={255} required />
        <TextInput label="Geboortejaar" name="birth_year" defaultValue={author.birth_year}
        type="number" min={0} step={1} required />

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