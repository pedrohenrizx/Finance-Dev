const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

class User {
    static create(username, password) {
        return new Promise((resolve, reject) => {
            db.run('INSERT INTO users (username, password) VALUES (?, ?)', [username, password], function(err) {
                if (err) return reject(err);
                resolve(this.lastID);
            });
        });
    }

    static findByUsername(username) {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
                if (err) return reject(err);
                resolve(row);
            });
        });
    }
}

module.exports = User;