const { MongoClient } = require('mongodb');

let client;
let db;

const connect = async () => {
    if (!client) {
        client = new MongoClient(process.env.MONGODB_URI);
        await client.connect();
        db = client.db(process.env.DB_NAME);
    }
    return db;
};

const getDB = () => {
    if (!db) {
        throw new Error('Database not connected');
    }
    return db;
};

module.exports = { connect, getDB };