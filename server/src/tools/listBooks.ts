import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { listBooks } from '../services/libraryApi.js';

export const listBooksTool = tool(
    async ({ page = 1, limit = 5 }) => {
        const books = await listBooks(page, limit);

        if (books.length === 0) {
            return 'No books found on this page.';
        }

        const lines = books.map((b) => {
            const authors = b.authors?.map((a) => a.name).join(' & ') ?? 'Unknown';
            const genre = b.genres?.[0] ?? 'Unknown';
            return `[${b._id}] "${b.title}" by ${authors} (${genre}, ${b.year}) — ${b.available}/${b.totalInventory} copies available`;
        });

        return [`Page ${page} — showing ${books.length} book(s):`, ...lines].join('\n');
    },
    {
        name: 'list_books',
        description:
            'Lists books available in the library with pagination. Returns title, author, genre, year, and availability.',
        schema: z.object({
            page: z.number().int().min(1).default(1).describe('Page number (starts at 1)'),
            limit: z.number().int().min(1).max(20).default(5).describe('Number of books per page'),
        }),
    },
);
