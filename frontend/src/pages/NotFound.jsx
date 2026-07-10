import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function NotFound() {
  return (
    <>
   

      <main
        className="d-flex align-items-center justify-content-center"
        style={{ minHeight: '80vh' }}
      >
        <div className="text-center">
          <h1
            className="fw-bold"
            style={{
              fontSize: '6rem',
              color: '#0b3a66'
            }}
          >
            404
          </h1>

          <h2 className="mb-3">
            Page Not Found
          </h2>

          <p className="text-muted mb-4">
            Sorry, the page you're looking for doesn't exist.
          </p>

          <Link
            to="/"
            className="btn btn-primary px-4"
          >
            Back Home
          </Link>
        </div>
      </main>

    </>
  )
}