import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { borrowBook } from '../services/libraryApi.js';

const LOAN_PERIOD_DAYS = 21; // matches library server's BORROWED_DURATION
//

export const borrowBookTool = tool(
    async ({ bookId, userId }) => {
        await borrowBook(userId, bookId);

        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + LOAN_PERIOD_DAYS);

        return [
            'Book checked out successfully!',
            `  Book ID: ${bookId}`,
            `  User: ${userId}`,
            `  Due date: ${dueDate.toISOString().split('T')[0]} (${LOAN_PERIOD_DAYS}-day loan period)`,
        ].join('\n');
    },
    {
        name: 'borrow_book',
        description:
            'Checks out a book for a user. Requires an available copy. The loan period is 21 days.',
        schema: z.object({
            bookId: z.string().describe('The book ISBN to borrow — use the ID returned by list_books or search_books'),
            userId: z.string().describe('The user ID borrowing the book'),
        }),
    },
);
