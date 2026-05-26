import { ChatOpenAI } from '@langchain/openai';
import { env } from './env.js';

export function createLLM(): ChatOpenAI {
    return new ChatOpenAI({
        model: env.openai.model,
        temperature: env.openai.temperature,
        apiKey: env.openai.apiKey,
    });
}
