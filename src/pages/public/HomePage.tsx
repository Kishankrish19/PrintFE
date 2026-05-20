import { useMemo } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { useSeo } from '../../hooks/useSeo';
import { getBanners } from '../../api/banners';
import { getFeaturedProducts, getAllProducts } from '../../api/products';
import { BannerCarousel } from '../../components/BannerCarousel';
import { ProductCard } from '../../components/ProductCard';
import { Card } from '../../components/ui/Card';

export default function HomePage() {
  const bannersState = useFetch(getBanners, []);
  const featuredState = useFetch(getFeaturedProducts, []);
  const productsState = useFetch(getAllProducts, []);

  useSeo({
    title: 'Printing3D Studio | Premium 3D Printing Materials',
    description: 'Shop modern 3D printing essentials and curated materials in a minimalist, SEO-friendly storefront.',
    url: window.location.href,
  });

  const latestProducts = useMemo(() => productsState.data?.slice(0, 6) ?? [], [productsState.data]);

  return (
    <div className="page-content">
      <BannerCarousel items={bannersState.data ?? []} />
      <section className="section grid-layout">
        <div className="spotlight-card">
          <h2>Minimalist 3D printing essentials</h2>
          <p>
            Create with calm confidence. Explore premium filaments, curated print-ready parts, and clean
            product guidance for modern makers.
          </p>
          <a className="button" href="/products">
            Browse collection
          </a>
        </div>
        <div className="feature-list">
          <Card>
            <h3>Curated materials</h3>
            <p>High-quality filaments and resin profiles chosen for reliability and finish.</p>
          </Card>
          <Card>
            <h3>Fast checkout</h3>
            <p>Secure, minimalist checkout flow designed to keep buying focused and effortless.</p>
          </Card>
          <Card>
            <h3>Quality support</h3>
            <p>Order history, wishlist, and premium product discovery built for scale.</p>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Featured collection</span>
          <h2>Premium picks</h2>
        </div>
        <div className="grid-columns">
          {featuredState.loading ? (
            <p>Loading featured products...</p>
          ) : featuredState.error ? (
            <p className="status-error">{featuredState.error}</p>
          ) : (
            featuredState.data?.map((product) => <ProductCard key={product.id} product={product} />)
          )}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <span className="eyebrow">New arrivals</span>
          <h2>Latest products</h2>
        </div>
        <div className="grid-columns">
          {productsState.loading ? (
            <p>Loading products…</p>
          ) : productsState.error ? (
            <p className="status-error">{productsState.error}</p>
          ) : (
            latestProducts.map((product) => <ProductCard key={product.id} product={product} />)
          )}
        </div>
      </section>
    </div>
  );
}
