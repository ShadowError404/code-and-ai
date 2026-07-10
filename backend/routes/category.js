const express = require('express')
const router = express.Router()

const {
  getAllCategories,
  getCategoryPosts
} = require('../controllers/categoryController')

router.get('/', getAllCategories)
router.get('/:slug/posts', getCategoryPosts)

module.exports = router