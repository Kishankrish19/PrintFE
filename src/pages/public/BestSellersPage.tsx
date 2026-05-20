import { useFetch } from '../../hooks/useFetch';
import { getBestSellers } from '../../api/products';
import { ProductCard } from '../../components/ProductCard';
import { useSeo } from '../../hooks/useSeo';

export default function BestSellersPage() {
  const bestSellersState = useFetch(getBestSellers, []);

  useSeo({
    title: 'Best sellers | Printing3D Studio',
    description: 'Discover the most popular 3D printing products selected by our community and experts.',
    url: window.location.href,
  });

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Best sellers</span>
          <h1>Top-rated essentials</h1>
        </div>
        {bestSellersState.loading ? (
          <p>Loading best sellers…</p>
        ) : bestSellersState.error ? (
          <p className="status-error">{bestSellersState.error}</p>
        ) : (
          <div className="grid-columns">
            {bestSellersState.data?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
