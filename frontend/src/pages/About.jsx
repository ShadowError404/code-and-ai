import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

/**
 * About — Static editorial page.
 *
 * Responsibilities:
 *  - Describes the blog's mission and editorial focus.
 *  - Shows an author bio card.
 *  - No state needed — purely presentational.
 */
export default function About() {
  return (
    <>
      <Navbar />

      <header className="sub-hero d-flex  align-items-center">
        <div className="container text-white text-center">
          <h1 className="fw-bold">About Code &amp; AI</h1>
          <p className="lead mt-2">We publish practical guides and deep dives for engineers and researchers.</p>
        </div>
      </header>

      <main className="py-5 min-vh-100">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-8">
              <h3>Our Mission</h3>
              <p>Code &amp; AI is where software development meets artificial intelligence. 
                We help developers harness AI to think faster,
                code smarter, and build next-generation applications.
                </p>


              <h4 className="mt-4">What we cover</h4>
              <ul>
                <li>AI for software engineers</li>
                <li>Smart code generation & refactoring</li>
                <li>Real-world implementation strategies</li>
                <li>AI Career & Productivity</li>
              </ul>
            </div>

            <div className="col-lg-4">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title">Editor</h5>
                      <p class="card-text"> Shadow — Software Engineer</p>
                      <p class="text-muted small">
                        Shadow writes about software engineering, programming, and artificial intelligence.
                      </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
