import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

/**
 * SignUp — Account creation form page.
 *
 * Responsibilities:
 *  - Controlled form for name, email, and password.
 *  - Calls handleSubmit on form submission (hook up to your auth API).
 *
 * State:
 *  - fields {object} — { name, email, password } controlled inputs.
 */
export default function SignUp() {
  const [fields, setFields] = useState({ name: '', email: '', password: '' })

  function handleChange(e) {
    const { name, value } = e.target
    setFields(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: call your registration API
    console.log('Register attempt:', fields.email)
  }

  return (
    <>
      <Navbar />

      <main className="py-5">
         <div className="container">
       
          <div className="row justify-content-center">
            <div className="col-md-7 col-lg-5">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title text-center">Create an account</h5>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Full name</label>
                      <input
                        className="form-control"
                        type="text"
                        name="name"
                        placeholder="Your name"
                        value={fields.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        className="form-control"
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={fields.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        className="form-control"
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={fields.password}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="d-grid">
                      <button className="btn btn-primary" type="submit">Sign Up</button>
                    </div>
                    <div className="text-center mt-3 small">
                      <Link to="/login">Already have an account? Login</Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

     
    </>
  )
}
