
import { useEffect, useState } from 'react'
import { getCategories } from '../services/categoryService'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'


import Footer from '../components/Footer.jsx'

/**
 * Categories — Topic directory page.
 *
 * Responsibilities:
 *  - Renders a card grid of topic areas.
 *  - Each card links to a filtered view (here simplified to /post/slug).
 *  - Stateless — data is co-located as a constant.
 *    In a real app, categories would be fetched from an API.
 */


export default function Categories() {

const [categories, setCategories] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


    useEffect(() => {
      const fetchCategories = async () => {
        try {
          const data = await getCategories()
          setCategories(data)
        } catch (err) {
          setError(err.message)
        } finally {
          setLoading(false)
        }
      }

      fetchCategories()
    }, [])

    if (loading) {
  return <p>Loading categories...</p>  }

    if (error) { 
  return <p>{error}</p>  }
                                 

  return (
    <>
      <Navbar />

      <header className="sub-hero d-flex align-items-center">
        <div className="container text-white text-center">
          <h1 className="fw-bold">Categories</h1>
          <p className="lead mt-2">Explore posts by topic</p>
        </div>
      </header>

      <main className="py-5 min-vh-100">
        <div className="container">
          <div className="row g-4">
            {categories.map((category) => (
              <div key={category.id} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body">
                    <h5 className="card-title">{category.name}</h5>
                    <p className="card-text text-muted">{category.description}</p>
                   <Link
                         to={`/categories/${category.slug}`}
                         className="btn btn-outline-primary btn-sm mt-2"
                   >
                              View Posts
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
