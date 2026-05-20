import { useFetch } from '../../hooks/useFetch';
import { getFeaturedProducts } from '../../api/products';
import { ProductCard } from '../../components/ProductCard';
import { useSeo } from '../../hooks/useSeo';

export default function FeaturedPage() {
  const featuredState = useFetch(getFeaturedProducts, []);

  useSeo({
    title: 'Featured | Printing3D Studio',
    description: 'Explore the selected featured 3D printing products chosen for quality and performance.',
    url: window.location.href,
  });

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Featured</span>
          <h1>Signature products</h1>
        </div>
        {featuredState.loading ? (
          <p>Loading featured collection…</p>
        ) : featuredState.error ? (
          <p className="status-error">{featuredState.error}</p>
        ) : (
          <div className="grid-columns">
            {featuredState.data?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
