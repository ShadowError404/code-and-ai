# Code & AI Blog — React (Vite) Migration

## Quick Start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → /dist
npm run preview    # preview production build
```

Copy your images from the original project into `src/assets/`:
```
src/assets/
  header.png
  left_post_image.png
  middle_post_image.png
  right_post_image.png
```

---

## Project Structure

```
src/
├── assets/                   ← images imported at build time
├── components/
│   ├── Navbar.jsx             ← shared top navigation (React Router NavLink)
│   ├── Footer.jsx             ← shared footer, accepts optional tagline prop
│   ├── PostCard.jsx           ← reusable blog card (title, date, excerpt, image)
│   └── CategoryFilter.jsx     ← filter pill buttons (stateless, callback-driven)
├── pages/
│   ├── Home.jsx               ← hero + category filter state + post grid
│   ├── About.jsx              ← static editorial / author info
│   ├── Categories.jsx         ← topic directory cards
│   ├── Contact.jsx            ← controlled contact form with success state
│   ├── Post.jsx               ← individual article (reads :slug from URL)
│   ├── Login.jsx              ← controlled login form
│   └── SignUp.jsx             ← controlled registration form
├── App.jsx                    ← route table (React Router v6)
├── main.jsx                   ← ReactDOM.createRoot entry point
└── index.css                  ← global styles (converted from styles.css)
```

---

## Component Responsibilities

| Component | What it does |
|---|---|
| `Navbar` | Brand link + nav links via `<NavLink>` (auto-active class) + Login/Signup buttons. Replaces the repeated `<nav>` block in every HTML file. |
| `Footer` | Copyright bar with optional `tagline` prop. Single source of truth. |
| `PostCard` | Displays one post preview. Receives all data as props — zero internal state. |
| `CategoryFilter` | Renders filter buttons. Calls `onSelect(id)` when clicked. Owns **no state** — the parent (Home) decides what's active. |
| `Home` | Owns `activeCategory` state. Filters `POSTS` array with `.filter()`. No DOM touching. |
| `Contact` | Controlled form with `fields` state. Shows success message after submit. |
| `Login` / `SignUp` | Controlled forms — inputs bound to state via `onChange`. |
| `Post` | Reads `:slug` from URL via `useParams()`. Looks up post data. Shows 404 state if slug unknown. |
| `App` | Only responsibility: the route table. Each `<Route>` maps a URL to a page. |

---

## The Big Migration: filter.js → React State

### Before (filter.js — imperative DOM manipulation)
```js
const buttons = document.querySelectorAll('.category-btn');
const posts   = document.querySelectorAll('.post-card');

buttons.forEach(button => {
  button.addEventListener('click', function () {
    buttons.forEach(btn => btn.classList.remove('active'));
    this.classList.add('active');

    const category = this.getAttribute('data-category');
    posts.forEach(post => {
      const cats = post.getAttribute('data-category').split(' ');
      post.style.display = (category === 'all' || cats.includes(category)) ? '' : 'none';
    });
  });
});
```
Problems: couples UI logic to the DOM, hard to test, can break when elements unmount.

### After (React — declarative state)
```jsx
// Home.jsx
const [activeCategory, setActiveCategory] = useState('all')

const visiblePosts =
  activeCategory === 'all'
    ? POSTS
    : POSTS.filter(post => post.categories.includes(activeCategory))

// CategoryFilter.jsx — just calls onSelect, owns nothing
<button onClick={() => onSelect(id)}>...</button>
```
Benefits: data lives in JS (not the DOM), filtering is a pure function, easy to test.

---

## Step-by-Step Git Commit Messages

Use these commits to build a clean history you can reference later:

```bash
# 1. Scaffold Vite project
git commit -m "chore: initialise Vite + React project

- Add package.json with react, react-dom, react-router-dom
- Add vite.config.js with @vitejs/plugin-react
- Add index.html entry point"

# 2. Global styles
git commit -m "style: migrate styles.css → src/index.css

- Convert all CSS custom properties to :root variables
- Update asset paths to use /src/assets prefix
- Remove dead .object-fit-cover utility (handled inline)"

# 3. Layout components
git commit -m "feat: add shared Navbar and Footer components

- Navbar uses React Router NavLink for automatic active state
- Footer accepts optional tagline prop
- Eliminates duplicated HTML across all 8 pages"

# 4. Reusable PostCard
git commit -m "feat: add PostCard component

- Receives title, date, excerpt, image, slug as props
- Stateless — no internal logic
- Uses React Router Link for navigation"

# 5. CategoryFilter — replaces filter.js
git commit -m "feat: add CategoryFilter component (replaces filter.js)

- Stateless component, calls onSelect callback on click
- Active state determined by activeCategory prop from parent
- No querySelector, no classList, no direct DOM access"

# 6. Home page with state-based filtering
git commit -m "feat: build Home page with React-state category filtering

- POSTS array co-located with page (move to /data later)
- useState(activeCategory) drives visible post list
- visiblePosts derived via Array.filter — no DOM manipulation
- Renders PostCard for each visible post"

# 7. Inner pages
git commit -m "feat: add About, Categories, Contact pages

- About: static, no state
- Categories: maps CATEGORY_CARDS array to card grid
- Contact: controlled form with submitted state and success message"

# 8. Post page with dynamic routing
git commit -m "feat: add Post page with dynamic slug routing

- useParams() reads :slug from URL
- Looks up post in shared POSTS array
- Renders 404 fallback for unknown slugs
- Sidebar shows related posts (excludes current)"

# 9. Auth pages
git commit -m "feat: add Login and SignUp pages with controlled forms

- Both use controlled inputs bound to useState
- handleSubmit prevents default and logs (wire up to API)
- React Router Link for cross-page navigation"

# 10. App routing
git commit -m "feat: add App.jsx route table and main.jsx entry

- BrowserRouter wraps the entire app in main.jsx
- App.jsx maps 7 routes to page components
- Clean separation: routing in App, layout in pages"

# 11. Assets
git commit -m "chore: move images to src/assets and update imports

- All image paths updated to use imported references
- Vite handles hashing and optimisation at build time"
```

---

## What to do next (production readiness)

1. **Extract post data** — Move `POSTS` out of `Home.jsx` into `src/data/posts.js`, then fetch from an API/CMS.
2. **Add a custom hook** — `useFilteredPosts(posts, category)` keeps filtering logic testable.
3. **Error boundaries** — Wrap `<Routes>` in a React error boundary for graceful failures.
4. **SEO** — Add [react-helmet-async](https://github.com/staylor/react-helmet-async) to set `<title>` and meta tags per page.
5. **Auth context** — Use `createContext` + `useReducer` to manage login state globally.
6. **Testing** — Add Vitest + React Testing Library; `CategoryFilter` and `PostCard` are easy first targets.
