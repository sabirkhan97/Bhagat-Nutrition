
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { products } from '../lib/productUtils';

const categories = [
  {
    id: 'whey-protein',
    name: 'WHEY PROTEIN',
    image: '/images/categories/whey-protein.webp',
  },
  {
    id: 'isolate-protein',
    name: 'ISOLATE PROTEIN',
    image: '/images/categories/isolate-protein.webp',
  },
  {
    id: 'mass-gainer',
    name: 'MASS GAINER',
    image: '/images/categories/mass-gainer.webp',
  },
  {
    id: 'creatine',
    name: 'CREATINE',
    image: '/images/categories/creatine.webp',
  },
  {
    id: 'pre-workout',
    name: 'PRE WORKOUT',
    image: '/images/categories/pre-workout.webp',
  },
  {
    id: 'eaa',
    name: 'EAA',
    image: '/images/categories/eaa.webp',
  },
  {
    id: 'multivitamin',
    name: 'MULTI-VITAMIN',
    image: '/images/categories/multivitamin.webp',
  },
  {
    id: 'fish-oil',
    name: 'FISH OIL',
    image: '/images/categories/fish-oil.webp',
  },
  {
    id: 'glutamine',
    name: 'GLUTAMINE',
    image: '/images/categories/glutamine.webp',
  },
  {
    id: 'collagen',
    name: 'COLLAGEN',
    image: '/images/categories/collagen.webp',
  },
];

export default function CategorySection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="category-showcase">
      <div className="category-container">

        {/* SECTION HEADING */}
        <div className="category-heading">
          <span className="category-eyebrow">
            FIND YOUR EDGE
          </span>

          <h2>
            SHOP BY <span>CATEGORY</span>
          </h2>

          <p>
            Explore our premium collection
            and find the right nutrition for your goals.
          </p>
        </div>

        {/* CATEGORY GRID */}
        <div
          className={`category-grid ${
            expanded ? 'category-grid-expanded' : 'category-grid-collapsed'
          }`}
        >
          {categories.map((category, index) => {
            const product = products.find(
              (item) => item.categoryId === category.id
            );

            const fallbackImage =
              product?.image ||
              product?.images?.[0] ||
              '';

            return (
              <Link
                to={`/shop?category=${category.id}`}
                className="category-card"
                key={category.id}
                style={{
                  animationDelay: `${index * 55}ms`,
                }}
              >
                <div className="category-card-image">

                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    onError={(event) => {
                      const image = event.currentTarget;

                      if (
                        fallbackImage &&
                        image.dataset.fallback !== 'used'
                      ) {
                        image.dataset.fallback = 'used';
                        image.src = fallbackImage;
                      } else {
                        image.style.display = 'none';
                      }
                    }}
                  />

                  <div className="category-image-overlay" />

                  <div className="category-card-content">
                    <h3>{category.name}</h3>

                    <span className="category-card-arrow">
                      <ArrowRight size={17} />
                    </span>
                  </div>

                </div>
              </Link>
            );
          })}
        </div>

        {/* VIEW ALL BUTTON */}
        <div className="category-view-all">

          {/* DESKTOP: DIRECT SHOP LINK */}
          <Link
            to="/shop"
            className="category-view-button category-desktop-view"
          >
            VIEW ALL CATEGORIES
            <ArrowRight size={17} />
          </Link>

          {/* MOBILE: EXPAND / COLLAPSE */}
          <button
            type="button"
            className="category-view-button category-mobile-view"
            onClick={() => setExpanded((previous) => !previous)}
            aria-expanded={expanded}
          >
            {expanded
              ? 'SHOW LESS'
              : 'VIEW ALL CATEGORIES'}

            {expanded ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </button>

        </div>

      </div>
    </section>
  );
}
