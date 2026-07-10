const Post = require('../models/post');

// Get all posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.getAll();
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Failed to fetch posts'
    });
  }
};

// Get a post by slug
exports.getPostBySlug = async (req, res) => {
  try {
    const post = await Post.getById(req.params.slug);

    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Failed to fetch post'
    });
  }
};

// Create a new post
exports.createPost = async (req, res) => {
  try {
    const { title, slug, content, category } = req.body;

    if (!title || !slug || !content || !category) {
      return res.status(400).json({
        error: 'All fields are required'
      });
    }

    const newPost = await Post.create({
      title,
      slug,
      content,
      category
    });

    res.status(201).json(newPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Failed to create post'
    });
  }
};

// Update  a post by ID
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, content, category } = req.body;

    if (!title || !slug || !content || !category) {
      return res.status(400).json({
        error: 'All fields are required'
      });
    }

    const updated = await Post.update(id, {
      title,
      slug,
      content,
      category
    });

    if (!updated) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    res.json({
      message: 'Post updated successfully'
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Failed to update post'
    });
  }
};

// Delete a post by ID
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Post.delete(id);

    if (!deleted) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    res.json({
      message: 'Post deleted successfully'
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Failed to delete post'
    });
  }
};