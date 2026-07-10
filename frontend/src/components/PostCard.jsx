import { Link } from 'react-router-dom'
const API_BASE_URL = 'http://localhost:5000';

export default function PostCard({ title, Published, excerpt, image_url, image_alt, slug }) {
  return (
    <article className="card h-100 shadow-sm border-0">
      {image_url && (
        <img
  src={`${API_BASE_URL}${image_url}`}
  className="card-img-top object-fit-cover"
  alt={image_alt || title}
  />
         
  
       
      )}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="text-muted small mb-2">Published {Published}</p>
        <p className="card-text text-muted flex-grow-1">{excerpt}</p>
        <div className="mt-3">
          <Link to={`/post/${slug}`} className="btn btn-outline-primary btn-sm">
            Read More
          </Link>
        </div>
      </div>
    </article>
  )
}
