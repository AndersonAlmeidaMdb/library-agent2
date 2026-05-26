import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { reserveBook } from '../services/libraryApi.js';

export const reserveBookTool = tool(
    async ({ bookId, userId }) => {
        const result = await reserveBook(userId, bookId);

        return [
            'Reservation confirmed!',
            `  Book ID: ${bookId}`,
            `  User: ${userId}`,
            `  Reservation ID: ${result.insertedId}`,
            `  Status: ${result.message}`,
        ].join('\n');
    },
    {
        name: 'reserve_book',
        description:
            'Reserves a book for a user. Use the book ID (ISBN) from list_books or search_books. A reservation holds the book without requiring immediate pickup.',
        schema: z.object({
            bookId: z.string().describe('The book ISBN to reserve — use the ID returned by list_books or search_books'),
            userId: z.string().describe('The user ID making the reservation'),
        }),
    },
);
