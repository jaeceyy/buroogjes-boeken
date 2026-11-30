export type Author = {
  id: number;
  name: string;
  birth_year: number;
};

export type AuthorRequest = {
  name: string;
  birth_year: number;
};

export async function getAuthors(signal?: AbortSignal): Promise<Author[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/authors`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Auteuren ophalen mislukt (${response.status}).`);
  }

  const result: { data: Author[] } = await response.json();
  return result.data;
} 

export async function createAuthor(
  author: AuthorRequest,
  accessToken?: string,
): Promise<Author> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/authors`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify(author),
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new Error(
      details?.message ?? `Auteur opslaan mislukt (${response.status}).`
    );
  }

  const result: { data: Author } = await response.json();
  return result.data;
}

export async function updateAuthor(
  id: number,
  author: AuthorRequest,
  accessToken?: string,
): Promise<void> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/authors/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify(author),
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new Error(
      details?.message ?? `Auteur bijwerken mislukt (${response.status}).`
    );
  }
}

export async function deleteAuthor(
  id: number,
  accessToken?: string,
): Promise<void> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/authors/${id}`, {
    method: "DELETE",
    headers: accessToken
      ? { Authorization: `Bearer ${accessToken}` }
      : {},
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null);
    throw new Error(
      details?.message ?? `Auteur verwijderen mislukt (${response.status}).`
    );
  }
}