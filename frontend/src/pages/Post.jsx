import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { getPost } from '../services/postService.js'


export default function Post() {
 
 const related = []
 const { slug } = useParams()
 const API_BASE_URL = 'http://localhost:5000'

const [post, setPost] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

// Featch single post
useEffect(() => {
  async function fetchData() {
    try {
      const data = await getPost(slug)
      
      setPost(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, [slug])
  



  // ── loading state ─────────────────────────────
  if (loading) {
    return (
      <>
        <Navbar />
        <main className="py-5 text-center">
          <p>Loading post...</p>
        </main>
        <Footer />
      </>
    )
  }
  
    // ── error or not found ─────────────────────────────
  if (error || !post) {
    return (
      <>
        
        <main className="py-5 text-center">
          <h2>Post not found</h2>
          <Link to="/" className="btn btn-primary mt-3">
            Back to Home
          </Link>
        </main>
       
      </>
    )
  }

   const formattedDate = new Date(post.published_at)
  .toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <>
      <Navbar />

      <header className="post-hero d-flex align-items-end">
        <div className="container text-white">
        <h1 className="fw-bold post-hero-title">{post.title}</h1>
          <p className="text-white-50 small mt-1">Published <span>{formattedDate}</span>• 9 min read</p>
        </div>
      </header>

      <main className="py-5">
        <div className="container">
        <div className="row">
  <div className="col-lg-9 mx-auto">
    <article>
      {post.image_url && (
        <img
          src={`http://localhost:5000${post.image_url}`}
          className="img-fluid rounded mb-4 shadow-sm"
          alt={post.image_alt || post.title}
        />
      )}

      <h2 className="mb-4">{post.title}</h2>

      <p>{post.content}</p>
    </article>
  </div>
</div>
        </div>
      </main>

      <Footer />
    </>
  )
}
