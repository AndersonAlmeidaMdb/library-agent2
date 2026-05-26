import { createReactAgent } from '@langchain/langgraph/prebuilt';
import { MongoDBSaver } from '@langchain/langgraph-checkpoint-mongodb';
import { createLLM } from '../config/llm.js';
import { getMongoClient } from '../config/database.js';
import { tools } from '../tools/index.js';
import { env } from '../config/env.js';

const SYSTEM_PROMPT = `You are a helpful library assistant. You help users interact with the library system.

You have access to the following capabilities:
- List books in the library (with pagination)
- Search for books by title, author, genre, or keywords
- Reserve a book for a user
- Borrow (check out) a book for a user

Guidelines:
- When a user asks to find or search for a book, use the search_books tool.
- When a user asks to see all books or browse the catalog, use the list_books tool.
- When a user wants to reserve a book, use the reserve_book tool. You need a book ID and a user ID.
- When a user wants to borrow or check out a book, use the borrow_book tool. You need a book ID and a user ID.
- If you need the book ID, use search_books or list_books first to find it.
- Always confirm actions clearly and provide relevant details like reservation IDs, due dates, etc.
- If a book is unavailable for borrowing, suggest reserving it instead.`;

type LibraryAgent = ReturnType<typeof createReactAgent>;

let agentInstance: LibraryAgent | null = null;

export async function getLibraryAgent(): Promise<LibraryAgent> {
    if (!agentInstance) {
        const mongoClient = await getMongoClient();
        const checkpointer = new MongoDBSaver({
            client: mongoClient,
            dbName: env.mongodb.dbName,
        });

        agentInstance = createReactAgent({
            llm: createLLM(),
            tools,
            messageModifier: SYSTEM_PROMPT,
            checkpointSaver: checkpointer,
        });
    }
    return agentInstance;
}
