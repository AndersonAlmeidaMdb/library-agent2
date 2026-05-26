import { env } from '../config/env.js';

const BASE = env.libraryApiUrl;

// ── Types mirroring the library server's response shapes ──────────────────────

export interface LibraryBook {
    _id: string;                              // ISBN
    title: string;
    authors?: { _id: string; name: string }[];
    genres?: string[];
    year: number;
    synopsis?: string;
    totalInventory: number;
    available: number;
}

interface JwtPayload {
    sub: string;  // MongoDB ObjectId string
    name: string;
    isAdmin: boolean;
}

interface CachedAuth {
    token: string;
    mongoUserId: string;
}

// ── JWT cache — one login per userId per server lifetime ──────────────────────

const authCache = new Map<string, CachedAuth>();

async function getAuth(userId: string): Promise<CachedAuth> {
    if (authCache.has(userId)) return authCache.get(userId)!;

    const res = await fetch(`${BASE}/users/login/${encodeURIComponent(userId)}`);
    if (!res.ok) throw new Error(`Login failed for "${userId}": HTTP ${res.status}`);

    const { jwt } = await res.json() as { jwt: string };
    const payload = JSON.parse(
        Buffer.from(jwt.split('.')[1], 'base64').toString('utf8'),
    ) as JwtPayload;

    const entry: CachedAuth = { token: jwt, mongoUserId: String(payload.sub) };
    authCache.set(userId, entry);
    return entry;
}

// ── Public API calls ──────────────────────────────────────────────────────────

export async function listBooks(page: number, limit: number): Promise<LibraryBook[]> {
    const skip = (page - 1) * limit;
    const res = await fetch(`${BASE}/books?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error(`Failed to list books: HTTP ${res.status}`);
    return res.json() as Promise<LibraryBook[]>;
}

export async function searchBooks(query: string): Promise<LibraryBook[]> {
    const res = await fetch(`${BASE}/books/search?term=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error(`Failed to search books: HTTP ${res.status}`);
    return res.json() as Promise<LibraryBook[]>;
}

export async function reserveBook(
    userId: string,
    bookId: string,
): Promise<{ message: string; insertedId: string }> {
    const { token } = await getAuth(userId);

    const res = await fetch(`${BASE}/reservations/${encodeURIComponent(bookId)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
    });

    const body = await res.json() as { message: string; insertedId?: string };
    if (!res.ok) throw new Error(body.message ?? `Reserve failed: HTTP ${res.status}`);
    return body as { message: string; insertedId: string };
}

export async function borrowBook(
    userId: string,
    bookId: string,
): Promise<{ mongoUserId: string }> {
    const { token, mongoUserId } = await getAuth(userId);

    const res = await fetch(
        `${BASE}/borrow/${encodeURIComponent(bookId)}/${encodeURIComponent(mongoUserId)}`,
        {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
        },
    );

    const body = await res.json() as { message?: string };
    if (!res.ok) throw new Error(body.message ?? `Borrow failed: HTTP ${res.status}`);
    return { mongoUserId };
}
