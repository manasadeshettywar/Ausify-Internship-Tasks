import { Cpu, Film, Music, Palette, Sparkles, Trophy, Utensils } from 'lucide-react';
import { EVENT_CATEGORIES } from '../../data/events';
import './CategoryPills.css';

const CATEGORY_ICONS = {
  All: Sparkles,
  Music,
  Tech: Cpu,
  Art: Palette,
  Food: Utensils,
  Sports: Trophy,
  Cinema: Film,
};

export function CategoryPills({ selected, onSelect }) {
  return (
    <div className="category-scroll" role="tablist" aria-label="Event categories">
      {EVENT_CATEGORIES.map((category) => {
        const Icon = CATEGORY_ICONS[category] || Sparkles;
        const isSelected = selected === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            className={`category-pill ${isSelected ? 'is-active' : ''}`}
            onClick={() => onSelect(category)}
          >
            <Icon size={15} aria-hidden="true" />
            <span>{category}</span>
          </button>
        );
      })}
    </div>
  );
}
