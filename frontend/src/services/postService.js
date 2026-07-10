const API_URL = 'http://localhost:5000/api/posts'


// Fetch all posts
export async function getPosts() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch posts')
  }

  return response.json()
}


// Fetch a single post by slug
export async function getPost(slug) {
  const response = await fetch(`${API_URL}/${slug}`)

  if (!response.ok) {
    throw new Error('Failed to fetch post')
  }

  return response.json()
}

