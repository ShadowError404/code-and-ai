const Category = require('../models/category')

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.getAll()
    res.json(categories)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server Error' })
  }
}



exports.getCategoryPosts = async (req, res) => {
  try {
    const { slug } = req.params

    const posts = await Category.getPostsBySlug(slug)

    res.json(posts)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server Error' })
  }
}
