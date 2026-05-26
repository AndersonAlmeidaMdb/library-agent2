import { MongoClient } from 'mongodb';
import { env } from './env.js';

let client: MongoClient | null = null;

export async function getMongoClient(): Promise<MongoClient> {
    if (!client) {
        client = new MongoClient(env.mongodb.uri);
        await client.connect();
    }
    return client;
}
