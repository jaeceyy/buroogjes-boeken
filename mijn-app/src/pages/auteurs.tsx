import { useEffect, useState } from "react";
import { getAuthors, deleteAuthor, type Author } from "../api/authors";
import { getBooks, type Book } from "../api/books";
import Navbar from "../components/navbar";
import CollectionPage from "../components/CollectionPage";
import EntityCard from "../components/entity_card";
import EntityModal from "../components/EntityModal";
import DeleteModal from "../components/DeleteModal";
import CreateAuthorForm from "../components/CreateAuthorForm";
import UpdateAuthorForm from "../components/UpdateAuthorForm";
import Auteurs_Sticker from "../assets/Alle_auteurs_sticker.svg";

export default function Auteurs({ accessToken = "" }: { accessToken?: string }) {
  const [authors, setAuthors] = useState<Author[] | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [authorToDelete, setAuthorToDelete] = useState<Author | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([getAuthors(controller.signal), getBooks(controller.signal)])
      .then(([authors, books]) => {
        setAuthors(authors);
        setBooks(books);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Auteurs ophalen mislukt.");
        }
      });

    return () => controller.abort();
  }, []);

  const query = search.trim().toLowerCase();
  const visibleAuthors = (authors ?? []).filter((author) =>
    author.name.toLowerCase().includes(query)
  );

  return (
    <main className="min-h-screen w-full bg-paper">
      <Navbar />

      <section className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-20 lg:pt-14 lg:pb-[180px]">
        <CollectionPage
          collection={authors === null ? "Collectie" : `Collectie · ${authors.length} auteurs`}
          title={<>Alle <em>auteurs</em></>}
          sticker={Auteurs_Sticker}
          searchPlaceholder="Zoek op naam..."
          actionLabel="Nieuwe auteur"
          onAction={() => setShowCreateForm(true)}
          onSearchChange={(event) => setSearch(event.target.value)}
        />

        {showCreateForm && (
          <EntityModal entity="author" title="Nieuwe auteur" onClose={() => setShowCreateForm(false)}>
            <CreateAuthorForm
              accessToken={accessToken}
              onCancel={() => setShowCreateForm(false)}
              onCreated={(newAuthor) => {
                setAuthors((current) => [...(current ?? []), newAuthor]);
                setShowCreateForm(false);
              }}
            />
          </EntityModal>
        )}

        {editingAuthor && (
          <EntityModal entity="author" title="Auteur bewerken" onClose={() => setEditingAuthor(null)}>
            <UpdateAuthorForm
              author={editingAuthor}
              accessToken={accessToken}
              onCancel={() => setEditingAuthor(null)}
              onUpdated={async () => {
                setEditingAuthor(null);
                try {
                  setAuthors(await getAuthors());
                  setError("");
                } catch {
                  setError("Auteur bijgewerkt, maar de lijst kon niet worden vernieuwd.");
                }
              }}
            />
          </EntityModal>
        )}

        {authorToDelete && (
          <DeleteModal
            itemName={authorToDelete.name}
            onClose={() => setAuthorToDelete(null)}
            onConfirm={async () => {
              const id = authorToDelete.id;
              await deleteAuthor(id, accessToken);
              setAuthors((current) => current?.filter((author) => author.id !== id) ?? null);
            }}
          />
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
          {error && <p role="alert">{error}</p>}
          {authors === null && !error && <p>Auteurs laden…</p>}
          {authors !== null && visibleAuthors.length === 0 && <p>Geen auteurs gevonden.</p>}

          {visibleAuthors.map((author) => {
            const count = books.filter((book) => book.author.id === author.id).length;

            return (
              <EntityCard
                key={author.id}
                type="author"
                title={author.name}
                metadata={[
                  `Geboren ${author.birth_year}`,
                  `${count} ${count === 1 ? "boek" : "boeken"}`,
                ]}
                onEdit={() => setEditingAuthor(author)}
                onDelete={() => setAuthorToDelete(author)}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
}