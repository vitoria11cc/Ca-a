import React from 'react';
import { 
  Sparkles, 
  Smartphone, 
  Laptop, 
  Tv, 
  Gamepad2, 
  Flame, 
  Home, 
  Layers 
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';

const ICON_MAP = {
  Sparkles: Sparkles,
  Smartphone: Smartphone,
  Laptop: Laptop,
  Tv: Tv,
  Gamepad2: Gamepad2,
  Flame: Flame,
  Home: Home,
};

export default function CategoryBar({ selectedCategory, onSelectCategory, countsByCategory }) {
  return (
    <div className="bg-sand-50/80 border-b border-sand-200 py-3 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 min-w-max">
          {CATEGORIES.map((cat) => {
            const IconComponent = ICON_MAP[cat.icon] || Layers;
            const isSelected = selectedCategory === cat.id;
            const count = countsByCategory?.[cat.id] ?? cat.count;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shadow-2xs ${
                  isSelected
                    ? 'bg-treasure-600 text-white shadow-md shadow-treasure-600/20'
                    : 'bg-white hover:bg-sand-100 text-sand-700 border border-sand-200/90 hover:border-sand-300'
                }`}
              >
                <IconComponent className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-treasure-600'}`} />
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isSelected ? 'bg-treasure-700 text-treasure-100' : 'bg-sand-100 text-sand-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
