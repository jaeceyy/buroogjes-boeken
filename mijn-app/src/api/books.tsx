export type Book = {
  id: number;
  name: string;
  year: number | null;
  author: { id: number; name: string };
  genres: { id: number; name: string }[];
};

export type BookRequest = {
  name: string;
  year?: number | null;
  author_id: number;
  genre_ids: number[];
};

export type Choice = {
  id: number;
  name: string;
};


export async function getBooks(signal?: AbortSignal): Promise<Book[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/books`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Boeken ophalen mislukt (${response.status}).`);
  }

  const result: { data: Book[] } = await response.json();
  return result.data;
} 

export async function createBook(
  book: BookRequest,
  accessToken?: string,
): Promise<Book> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new Error(
      details?.message ?? `Boek opslaan mislukt (${response.status}).`
    );
  }

  const result: { data: Book } = await response.json();
  return result.data;
}

export async function updateBook(
  id: number,
  book: BookRequest,
  accessToken?: string,
): Promise<void> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new Error(
      details?.message ?? `Boek bijwerken mislukt (${response.status}).`
    );
  }
}

export async function getChoices(
  collection: "authors" | "genres",
  signal: AbortSignal,
): Promise<Choice[]> {
  const response = await fetch(
    `${import.meta.env.BASE_URL}api/${collection}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Auteurs of genres laden mislukt (${response.status}).`);
  }

  const result: { data: Choice[] } = await response.json();
  return result.data;
}

export async function deleteBook(
  id: number,
  accessToken?: string,
): Promise<void> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/books/${id}`, {
    method: "DELETE",
    headers: accessToken
      ? { Authorization: `Bearer ${accessToken}` }
      : {},
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new Error(
      details?.message ?? `Boek verwijderen mislukt (${response.status}).`
    );
  }
}