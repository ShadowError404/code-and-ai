import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

/**
 * Contact — Message form page.
 *
 * Responsibilities:
 *  - Renders a controlled contact form using React state.
 *  - Validates fields on submit and shows a success message.
 *
 * State:
 *  - fields  {object}  — Controlled input values (name, email, message).
 *  - submitted {bool}  — Whether the form has been successfully submitted.
 *
 * Note: The original HTML used an uncontrolled <form> with no JS.
 *       In React, controlled components keep form data in state so we
 *       can validate, transform, or POST to an API before submission.
 */
export default function Contact() {
  const [fields, setFields]       = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setFields(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: POST to your API endpoint here
    console.log('Form submitted:', fields)
    setSubmitted(true)
  }

  return (
    <>
      <Navbar />

      <header className="sub-hero d-flex align-items-center">
        <div className="container text-white text-center">
          <h1 className="fw-bold">Contact</h1>
          <p className="lead mt-2">Get in touch with the editorial team</p>
        </div>
      </header>

      <main className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title">Send us a message</h5>

                  {submitted ? (
                    <div className="alert alert-success mt-3">
                      Thanks for your message! We'll get back to you shortly.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label className="form-label">Name</label>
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
                        <label className="form-label">Message</label>
                        <textarea
                          className="form-control"
                          rows="5"
                          name="message"
                          placeholder="How can we help?"
                          value={fields.message}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="text-end">
                        <button className="btn btn-primary" type="submit">
                          Send Message
                        </button>
                      </div>
                    </form>
                  )}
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
