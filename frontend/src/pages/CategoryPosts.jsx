import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PostCard from '../components/PostCard.jsx'

import { getCategoryPosts } from '../services/categoryService'

export default function CategoryPosts() {
const { slug } = useParams()

const [posts, setPosts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

useEffect(() => {
const fetchPosts = async () => {
try {
setLoading(true)
setError(null)


    const data = await getCategoryPosts(slug)
    setPosts(data)
  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
}

if (slug) {
  fetchPosts()
}


}, [slug])

return (
<> <Navbar />


  <header className="sub-hero d-flex align-items-center">
    <div className="container text-center text-white">
      <h1 className="fw-bold text-capitalize">
        {slug}
      </h1>

      <p className="lead mt-2">
        Explore posts in this category
      </p>
    </div>
  </header>

  <main className="py-5 min-vh-100">
    <div className="container">
      {loading ? (
        <p>Loading posts...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : posts.length === 0 ? (
        <p>No posts found</p>
      ) : (
        <div className="row g-4">
          {posts.map(post => (
            <div
              key={post.id}
              className="col-md-6 col-lg-4"
            >
              <PostCard {...post} />
            </div>
          ))}
        </div>
      )}
    </div>
  </main>

  <Footer />
</>


)
}
