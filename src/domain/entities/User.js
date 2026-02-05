class User {
    constructor({ id, username, email, password, role, createdAt }) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password;
        this.role = role;
        this.createdAt = createdAt;
    }

    static roles = {
        USER: 'user',
        ADMIN: 'admin'
    };
}

module.exports = User;