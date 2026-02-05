class BlogPost {
    constructor({ id, title, body, author, createdAt, updatedAt }) {
        this.id = id;
        this.title = title;
        this.body = body;
        this.author = author;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}

module.exports = BlogPost;