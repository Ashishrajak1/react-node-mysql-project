import db from "../config/db.js";

class Product {
  static async findAll() {
    const sql = "SELECT * FROM products";
    return new Promise((resolve, reject) => {
      db.query(sql, (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }

  static async findById(id) {
    const sql = "SELECT * FROM products WHERE id = ?";
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  }

  static async create(productData) {
    const { name, description, price, image } = productData;
    const sql =
      "INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)";
    return new Promise((resolve, reject) => {
      db.query(sql, [name, description, price, image], (err, result) => {
        if (err) reject(err);
        resolve({ id: result.insertId, ...productData });
      });
    });
  }

  static async update(id, productData) {
    const { name, description, price, image } = productData;
    const sql =
      "UPDATE products SET name = ?, description = ?, price = ?, image = ? WHERE id = ?";
    return new Promise((resolve, reject) => {
      db.query(sql, [name, description, price, image, id], (err, result) => {
        if (err) reject(err);
        if (result.affectedRows === 0) resolve(null);
        resolve({ id, ...productData });
      });
    });
  }

  static async delete(id) {
    const sql = "DELETE FROM products WHERE id = ?";
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        resolve(result.affectedRows > 0);
      });
    });
  }
}

export default Product;
