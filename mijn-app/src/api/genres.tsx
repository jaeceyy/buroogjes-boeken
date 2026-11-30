export type Genre = {
  id: number;
  name: string;
  description: string | null;
};

export type GenreRequest = {
  name: string;
  description?: string | null;
};

export async function getGenres(signal?: AbortSignal): Promise<Genre[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/genres`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Auteuren ophalen mislukt (${response.status}).`);
  }

  const result: { data: Genre[] } = await response.json();
  return result.data;
} 

export async function createGenre(
  author: GenreRequest,
  accessToken?: string,
): Promise<Genre> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/genres`, {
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

  const result: { data: Genre } = await response.json();
  return result.data;
}

export async function updateGenre(
  id: number,
  author: GenreRequest,
  accessToken?: string,
): Promise<void> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/genres/${id}`, {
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

export async function deleteGenre(
  id: number,
  accessToken?: string,
): Promise<void> {
  const response = await fetch(`${import.meta.env.BASE_URL}api/genres/${id}`, {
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