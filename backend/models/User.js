import db from "../config/db.js";

class User {
  static async create(userData) {
    const { name, email, password, image } = userData;
    const sql =
      "INSERT INTO users (name, email, password, image) VALUES (?, ?, ?, ?)";
    return new Promise((resolve, reject) => {
      db.query(sql, [name, email, password, image], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }

  static async findByEmail(email) {
    const sql = "SELECT * FROM users WHERE email = ?";

    return new Promise((resolve, reject) => {
      db.query(sql, [email], (err, result) => {
        if (err) {
          return reject(err);
        }
        resolve(result[0]);
      });
    });
  }

  static async findById(id) {
    const sql = "SELECT id, name, email, image FROM users WHERE id = ?";
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  }
}

export default User;
