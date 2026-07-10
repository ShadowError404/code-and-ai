const API_URL = 'http://localhost:5000/api/categories'

export async function getCategories() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch categories')
  }

  return response.json()
}


export async function getCategoryPosts(slug) {
  const response = await fetch(`${API_URL}/${slug}/posts`)

  if (!response.ok) {
    throw new Error('Failed to fetch category posts')
  }

  return response.json()
}