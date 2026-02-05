const { getDB } = require('../connection');
const User = require('../../../../domain/entities/User');

class UserRepository {
    constructor() {
        this.collectionName = 'users';
    }

    async create(user) {
        const db = getDB();
        const result = await db.collection(this.collectionName).insertOne(user);
        return { ...user, id: result.insertedId.toString() };
    }

    async findByEmail(email) {
        const db = getDB();
        const user = await db.collection(this.collectionName).findOne({ email });
        if (!user) return null;
        return new User({ ...user, id: user._id.toString() });
    }

    async findById(id) {
        const db = getDB();
        const objectId = new require('mongodb').ObjectId(id);
        const user = await db.collection(this.collectionName).findOne({ _id: objectId });
        if (!user) return null;
        return new User({ ...user, id: user._id.toString() });
    }
}

module.exports = UserRepository;