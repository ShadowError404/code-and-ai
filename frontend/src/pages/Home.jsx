import { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import PostCard from '../components/PostCard.jsx'
import { getPosts } from '../services/postService';

// import { POSTS } from '../data/posts.js'
import headerImage from '../assets/img/header.png'

const HOME_FILTERS = [
  { id: 'all',    label: 'All Posts'   },
  { id: 'coding', label: 'Coding'      },
  { id: 'ai',     label: 'AI Insights' },
]


export default function Home() {

  const [activehomeCategory, setActiveCategory] = useState('all')
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const visiblePosts =
    activehomeCategory === 'all'
      ? posts
      : posts.filter(post => post.home_tag === activehomeCategory)

  useEffect(() => {
  async function loadPosts() {
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  loadPosts();
}, []);
  
  

  return (
    <>
      <Navbar />

      {/* ─ Hero ── */}
      <header
        className="hero d-flex align-items-center"
        style={{ backgroundImage: `url(${headerImage})` }}
      >
        <div className="container text-center text-white">
          <h1 className="display-5 fw-bold">Welcome to Code &amp; AI Blog</h1>
          <p className="lead mt-3">Exploring Programming &amp; Artificial Intelligence</p>
          <a href="#latest" className="btn btn-lg btn-light btn-cta mt-3">
            Read the Latest Posts
          </a>
        </div>
      </header>

      {/* ── Category filter ── */}
      <CategoryFilter
        categories={HOME_FILTERS} 
        activeCategory={activehomeCategory}
        onSelect={setActiveCategory}
      />
         
      {/* ── Latest posts grid ── */}
      <main id="latest" className="pb-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <h2 className="h4 mb-0">Latest Posts</h2>
            <small className="text-muted">Stay up to date with in-depth articles</small>
          </div>

          <div className="row g-4">
            {visiblePosts.map(post => (
              <div key={post.slug} className="col-12 col-md-6 col-lg-4">
                <PostCard {...post} />
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link className="btn btn-lg btn-secondary" to="/categories">
              View All Posts
            </Link>
          </div>
        </div>
      </main>

      <Footer tagline="Insights on programming and machine intelligence." />
    </>
  )
}