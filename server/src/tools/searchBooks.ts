import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { searchBooks } from '../services/libraryApi.js';

export const searchBooksTool = tool(
    async ({ query }) => {
        const results = await searchBooks(query);

        if (results.length === 0) {
            return `No books found matching "${query}".`;
        }

        const lines = results.map((b) => {
            const authors = b.authors?.map((a) => a.name).join(' & ') ?? 'Unknown';
            const genre = b.genres?.[0] ?? 'Unknown';
            return [
                `[${b._id}] "${b.title}" by ${authors} (${genre}, ${b.year})`,
                `  Synopsis: ${b.synopsis ?? 'N/A'}`,
                `  Availability: ${b.available}/${b.totalInventory} copies`,
            ].join('\n');
        });

        return [`Found ${results.length} book(s) matching "${query}":`, ...lines].join('\n\n');
    },
    {
        name: 'search_books',
        description:
            'Searches for books by title, author, genre, or keywords using the library\'s AI-powered vector search. Returns matching books with full details.',
        schema: z.object({
            query: z.string().min(1).describe('Search term — can be a title, author name, genre, or keyword'),
        }),
    },
);
