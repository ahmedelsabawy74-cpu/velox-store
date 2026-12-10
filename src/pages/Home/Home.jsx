import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryCard } from '../../components/CategoryCard/CategoryCard';
import { EditorialBanner } from '../../components/EditorialBanner/EditorialBanner';
import { Hero } from '../../components/Hero/Hero';
import { Newsletter } from '../../components/Newsletter/Newsletter';
import { ProductGrid } from '../../components/ProductGrid/ProductGrid';
import { QuickViewModal } from '../../components/QuickViewModal/QuickViewModal';
import { ProductGridSkeleton, StateFeedback } from '../../components/common/StateFeedback';
import { getFeaturedProducts } from '../../services/productService';
import './Home.css';

export const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const loadFeatured = () => {
    setLoading(true);
    setError(null);
    getFeaturedProducts(6)
      .then((res) => {
        setFeatured(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Could not load featured pieces.');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadFeatured();
  }, []);

  return (
    <div>
      <Hero />

      <section className="home-section" aria-labelledby="categories-heading">
        <div className="container-shell">
          <div className="home-section-header">
            <div>
              <span className="home-section-kicker">The Houses</span>
              <h2 id="categories-heading" className="home-section-title">
                Shop by Department
              </h2>
            </div>
          </div>

          <div className="categories-grid">
            <CategoryCard
              title="Men"
              subtitle="Tailored Essentials"
              to="/men"
              image="/src/assets/images/men.jpg"
              alt="Men's olive Egyptian cotton overshirt and tailored trousers"
            />
            <CategoryCard
              title="Women"
              subtitle="Burgundy & Silk Tailoring"
              to="/women"
              image="/src/assets/images/women.jpg"
              alt="Women's double-breasted burgundy cashmere coat over silk blouse"
            />
            <CategoryCard
              title="Kids"
              subtitle="Heirloom Organic Knits"
              to="/kids"
              image="/src/assets/images/kids.jpg"
              alt="Kids organic cotton cable-knit cardigan and olive linen shirt set"
            />
          </div>
        </div>
      </section>


      <EditorialBanner />
      <Newsletter />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
