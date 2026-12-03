import { Search, X } from 'lucide-react';
import './SearchBar.css';

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search concerts, tech summits, venues...',
  ariaLabel = 'Search events',
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  return (
    <form className="search-bar" role="search" onSubmit={handleFormSubmit}>
      <Search size={18} className="search-bar-icon" aria-hidden="true" />
      <input
        type="search"
        className="search-bar-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
