
const db = require('../config/db');

class Post {

  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM posts ORDER BY created_at DESC');
    return rows;
  }

  static async getById(slug) {
    const [rows] = await db.execute('SELECT * FROM posts WHERE slug = ?', [slug]);
    return rows[0];
  }


  static async create({ title, slug, content, category }) {
    const [result] = await db.execute(
      'INSERT INTO posts (title, slug, content, category) VALUES (?, ?, ?, ?)',
      [title, slug, content, category]
    );
    return { id: result.insertId };
  }


  static async update(id, { title, slug, content, category }) {
    const [result] = await db.execute(
      `UPDATE posts 
      SET title = ?, slug = ?, content = ?, category = ?
      WHERE id = ?`,
      [title, slug, content, category, id]
    );

    return result.affectedRows > 0;
  }

  static async delete(id) {
  const [result] = await db.execute(
    'DELETE FROM posts WHERE id = ?',
    [id]
  );

  return result.affectedRows > 0;
}

}

module.exports = Post;