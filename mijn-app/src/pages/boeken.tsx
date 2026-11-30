import { useEffect, useState } from "react";
import { deleteBook, getBooks, type Book } from "../api/books";
import Navbar from "../components/navbar";
import CollectionPage from "../components/CollectionPage";
import EntityCard from "../components/entity_card";
import Boeken_Sticker from "../assets/Alle_boeken_sticker.svg";
import CreateBookForm from "../components/CreateBookForm";
import EntityModal from "../components/EntityModal";
import UpdateBookForm from "../components/UpdateBookForm";
import DeleteModal from "../components/DeleteModal";

export default function Boeken() {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getBooks(controller.signal)
      .then(setBooks)
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Boeken ophalen mislukt.");
        }
      });

    return () => controller.abort();
  }, []);

  const query = search.trim().toLowerCase();
  const visibleBooks = (books ?? []).filter((book) =>
    book.name.toLowerCase().includes(query)
  );

  return (
    <main className="min-h-screen w-full bg-paper">
      <Navbar />

      <section className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-20 lg:pt-14 lg:pb-[180px]">
        {/* Collection page dingen */}
        <CollectionPage
          collection={books === null ? "Collectie" : `Collectie · ${books.length} boeken`}
          title={<>Alle <em>boeken</em></>}
          sticker={Boeken_Sticker}
          searchPlaceholder="Zoek op titel..."
          actionLabel="Nieuw boek"
          onAction={() => setShowCreateForm(true)}
          onSearchChange={(event) => setSearch(event.target.value)}
        />

        {editingBook && (
          <EntityModal
            entity="book"
            title="Boek bewerken"
            onClose={() => setEditingBook(null)}
          >
            <UpdateBookForm
              book={editingBook}
              onCancel={() => setEditingBook(null)}
              onUpdated={async () => {
                setEditingBook(null);

                try {
                  setBooks(await getBooks());
                  setError("");
                } catch {
                  setError("Boek bijgewerkt, maar de lijst kon niet worden vernieuwd.");
                }
              }}
            />
          </EntityModal>
        )}

        {bookToDelete && (
        <DeleteModal
          itemName={bookToDelete.name}
          onClose={() => setBookToDelete(null)}
          onConfirm={async () => {
            const id = bookToDelete.id;
            await deleteBook(id);
            setBooks((current) => current?.filter((book) => book.id !== id) ?? null);
          }}
        />
        )}

        {showCreateForm && (
          <EntityModal
            entity="book"
            title="Nieuw boek"
            onClose={() => setShowCreateForm(false)}
          >
            <CreateBookForm
              onCancel={() => setShowCreateForm(false)}
              onCreated={(newBook) => {
                setBooks((current) => [...(current ?? []), newBook]);
                setShowCreateForm(false);
              }}
            />
          </EntityModal>
          
        )}

        {/* Entity card dingen */}
        <div className="mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
          {error && <p role="alert">{error}</p>}
          {books === null && !error && <p>Boeken laden…</p>}
          {books !== null && visibleBooks.length === 0 && (
            <p>Geen boeken gevonden.</p>
          )}

          {visibleBooks.map((book) => (
            <EntityCard
              key={book.id}
              type="book"
              onEdit={() => setEditingBook(book)}
              onDelete={() => setBookToDelete(book)}
              title={book.name}
              metadata={[
                [book.author.name, book.year].filter((value) => value != null).join(" · "),
                book.genres.map((genre) => genre.name).join(", "),
              ]}
            />
          ))}
        </div>
      </section>
    </main>
  );
}