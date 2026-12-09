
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
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_06_54_28_PM.png?v=1789910691&width=600',
  },
  {
    id: 'isolate-protein',
    name: 'ISOLATE PROTEIN',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_06_56_28_PM.png?v=1789910811&width=600',
  },
  {
    id: 'mass-gainer',
    name: 'MASS GAINER',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_06_58_22_PM.png?v=1789910929&width=600',
  },
  {
    id: 'creatine',
    name: 'CREATINE',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_06_59_46_PM.png?v=1789911019&width=600',
  },
  {
    id: 'pre-workout',
    name: 'PRE WORKOUT',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_07_00_56_PM.png?v=1789911077&width=600',
  },
  {
    id: 'eaa',
    name: 'EAA',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_07_03_06_PM.png?v=1789911200&width=600',
  },
  {
    id: 'multivitamin',
    name: 'MULTI-VITAMIN',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_07_03_56_PM.png?v=1789911258&width=600',
  },
  {
    id: 'fish-oil',
    name: 'FISH OIL',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_07_05_00_PM.png?v=1789911322&width=600',
  },
  {
    id: 'glutamine',
    name: 'GLUTAMINE',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_07_08_21_PM.png?v=1789911520&width=600',
  },
  {
    id: 'collagen',
    name: 'COLLAGEN',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_07_14_16_PM.png?v=1789911878&width=600',
  },
  {
    id: 'peanut-butter',
    name: 'PEANUT BUTTER',
    image: 'https://bhagatnutrition.in/cdn/shop/files/ChatGPT_Image_Sep_20_2026_07_15_30_PM.png?v=1789911948&width=600',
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
