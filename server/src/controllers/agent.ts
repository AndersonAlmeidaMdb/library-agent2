import { Request, Response } from 'express';
import { HumanMessage } from '@langchain/core/messages';
import { randomUUID } from 'crypto';
import { getLibraryAgent } from '../agents/index.js';

interface ChatRequest {
    message: string;
    userId?: string;
    threadId?: string;
}

function extractText(content: unknown): string {
    if (typeof content === 'string') return content;
    if (Array.isArray(content)) {
        const textPart = content.find(
            (p) => typeof p === 'object' && p !== null && 'type' in p && (p as { type: string }).type === 'text',
        );
        if (textPart && 'text' in (textPart as object)) return (textPart as { text: string }).text;
    }
    return JSON.stringify(content);
}

export async function chat(req: Request, res: Response): Promise<void> {
    const { message, userId = 'anonymous', threadId = randomUUID() } = req.body as ChatRequest;

    if (!message || typeof message !== 'string' || message.trim() === '') {
        res.status(400).json({ error: '"message" is required and must be a non-empty string.' });
        return;
    }

    const agent = await getLibraryAgent();

    const result = await agent.invoke(
        { messages: [new HumanMessage(`[User ID: ${userId}] ${message.trim()}`)] },
        { configurable: { thread_id: threadId } },
    );

    const lastMessage = result.messages[result.messages.length - 1];

    res.json({
        userId,
        threadId,
        response: extractText(lastMessage.content),
    });
}
