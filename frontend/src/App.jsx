import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Categories from './pages/Categories.jsx'
import Contact from './pages/Contact.jsx'
import Post from './pages/Post.jsx'
import Login from './pages/Login.jsx'
import SignUp from './pages/SignUp.jsx'
import CategoryPosts from './pages/CategoryPosts.jsx'
import NotFound from './pages/NotFound.jsx'
/**
 * App.jsx — Root component.
 * Owns the route table. Each <Route> maps a URL path to a page component.
 * Adding a new page = one new <Route> here plus a new file in /pages.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/"           element={<Home />} />
      <Route path="/about"      element={<About />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/categories/:slug" element={<CategoryPosts />} />
      <Route path="/contact"    element={<Contact />} />
      <Route path="/post/:slug" element={<Post />} />
      <Route path="/login"      element={<Login />} />
      <Route path="/signup"     element={<SignUp />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
