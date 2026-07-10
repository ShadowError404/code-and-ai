const db = require('../config/db')

class Category {
  static async getAll() {
    const [rows] = await db.execute(
      'SELECT * FROM categories ORDER BY name'
    )

    return rows
  }

static async getPostsBySlug(slug) {
  const [rows] = await db.execute(
    `
    SELECT DISTINCT p.*
    FROM posts p
    INNER JOIN post_categories pc ON pc.post_id = p.id
    INNER JOIN categories c ON c.id = pc.category_id
    WHERE c.slug = ?
    ORDER BY p.created_at DESC
    `,
    [slug]
  )

  return rows
}
  
}

module.exports = Category