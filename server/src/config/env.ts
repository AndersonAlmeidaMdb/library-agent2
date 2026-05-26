import 'dotenv/config';

function requireEnv(key: string): string {
    const value = process.env[key];
    if (!value) throw new Error(`Missing required environment variable: ${key}`);
    return value;
}
//

export const env = {
    port: parseInt(process.env.PORT ?? '3000', 10),
    openai: {
        apiKey: requireEnv('OPENAI_API_KEY'),
        model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
        temperature: parseFloat(process.env.OPENAI_TEMPERATURE ?? '0'),
    },
    mongodb: {
        uri: requireEnv('MONGODB_URI'),
        dbName: process.env.MONGODB_DB_NAME ?? 'agent_api',
    },
    libraryApiUrl: process.env.LIBRARY_API_URL ?? 'http://localhost:5000',
};
