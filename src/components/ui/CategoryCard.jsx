import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './CategoryCard.css'

function CategoryCard({ category }) {
  return (
    <Link to={category.to} className="category-card">
      <div className="category-card-media">
        <img
          src={category.image}
          alt={category.name}
          className="category-card-image"
          loading="lazy"
        />
      </div>

      <div className="category-card-footer">
        <div className="category-card-meta">
          <span className="category-card-name">{category.name}</span>
          <span className="category-card-count">{category.count}</span>
        </div>
        <span className="category-card-icon" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.75} />
        </span>
      </div>
    </Link>
  )
}

export default CategoryCard
