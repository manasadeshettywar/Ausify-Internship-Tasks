import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="container">
      <section className="nova-placeholder" aria-labelledby="notfound-heading">
        <span className="eyebrow">404</span>
        <h1 id="notfound-heading">Page Not Found</h1>
        <p>The requested route does not exist.</p>
        <div className="nova-placeholder-actions">
          <Link to="/" className="btn btn-primary">
            Return Home
          </Link>
        </div>
      </section>
    </div>
  )
}

export default NotFoundPage
