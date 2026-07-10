// Import express and router
const express = require('express');
const router = express.Router();

// Import post controller
const postController = require('../controllers/postController');

// Get all posts
router.get('/', postController.getAllPosts);

// Get a post by slug
router.get('/:slug', postController.getPostBySlug);

// Create a new post
router.post('/', postController.createPost);

// Update a post by ID
router.put('/:id', postController.updatePost);

// Delete a post by ID
router.delete('/:id', postController.deletePost);



// Export router
module.exports = router;