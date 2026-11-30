import { useEffect, useState } from "react";
import { getGenres, deleteGenre, type Genre } from "../api/genres";
import { getBooks, type Book } from "../api/books";
import Navbar from "../components/navbar";
import CollectionPage from "../components/CollectionPage";
import EntityCard from "../components/entity_card";
import EntityModal from "../components/EntityModal";
import DeleteModal from "../components/DeleteModal";
import CreateGenreForm from "../components/CreateGenreForm";
import UpdateGenreForm from "../components/UpdateGenreForm";
import Genres_Sticker from "../assets/Alle_genres_sticker.svg";

export default function Genres({
  accessToken = sessionStorage.getItem("b302.accessToken") ?? undefined,
}: { accessToken?: string }) {
  const [genres, setGenres] = useState<Genre[] | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingGenre, setEditingGenre] = useState<Genre | null>(null);
  const [genreToDelete, setGenreToDelete] = useState<Genre | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([getGenres(controller.signal), getBooks(controller.signal)])
      .then(([genres, books]) => {
        setGenres(genres);
        setBooks(books);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Genres ophalen mislukt.");
        }
      });

    return () => controller.abort();
  }, []);

  const query = search.trim().toLowerCase();
  const visibleGenres = (genres ?? []).filter((genre) =>
    genre.name.toLowerCase().includes(query)
  );

  return (
    <main className="min-h-screen w-full bg-paper">
      <Navbar />

      <section className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-20 lg:pt-14 lg:pb-[180px]">
        <CollectionPage
          collection={genres === null ? "Collectie" : `Collectie · ${genres.length} genres`}
          title={<>Alle <em>genres</em></>}
          sticker={Genres_Sticker}
          searchPlaceholder="Zoek op naam..."
          actionLabel="Nieuw genre"
          onAction={() => setShowCreateForm(true)}
          onSearchChange={(event) => setSearch(event.target.value)}
        />

        {showCreateForm && (
          <EntityModal entity="genre" title="Nieuw genre" onClose={() => setShowCreateForm(false)}>
            <CreateGenreForm
              accessToken={accessToken}
              onCancel={() => setShowCreateForm(false)}
              onCreated={(newGenre) => {
                setGenres((current) => [...(current ?? []), newGenre]);
                setShowCreateForm(false);
              }}
            />
          </EntityModal>
        )}

        {editingGenre && (
          <EntityModal entity="genre" title="Genre bewerken" onClose={() => setEditingGenre(null)}>
            <UpdateGenreForm
              genre={editingGenre}
              accessToken={accessToken}
              onCancel={() => setEditingGenre(null)}
              onUpdated={async () => {
                setEditingGenre(null);
                try {
                  setGenres(await getGenres());
                  setError("");
                } catch {
                  setError("Genre bijgewerkt, maar de lijst kon niet worden vernieuwd.");
                }
              }}
            />
          </EntityModal>
        )}

        {genreToDelete && (
          <DeleteModal
            itemName={genreToDelete.name}
            onClose={() => setGenreToDelete(null)}
            onConfirm={async () => {
              const id = genreToDelete.id;
              await deleteGenre(id, accessToken);
              setGenres((current) => current?.filter((genre) => genre.id !== id) ?? null);
            }}
          />
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
          {error && <p role="alert">{error}</p>}
          {genres === null && !error && <p>Genres laden…</p>}
          {genres !== null && visibleGenres.length === 0 && <p>Geen genres gevonden.</p>}

          {visibleGenres.map((genre) => {
            const count = books.filter((book) =>
              book.genres.some((bookGenre) => bookGenre.id === genre.id)
            ).length;

            return (
              <EntityCard
                key={genre.id}
                type="genre"
                title={genre.name}
                metadata={[
                  ...(genre.description ? [genre.description] : []),
                  `${count} ${count === 1 ? "boek" : "boeken"}`,
                ]}
                onEdit={() => setEditingGenre(genre)}
                onDelete={() => setGenreToDelete(genre)}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
}