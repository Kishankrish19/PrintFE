import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getAllProducts } from '../../api/products';
import { getCategoryById } from '../../api/categories';
import { ProductCard } from '../../components/ProductCard';
import { useSeo } from '../../hooks/useSeo';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const categoryState = useFetch(() => getCategoryById(categoryId ?? ''), [categoryId]);
  const productsState = useFetch(getAllProducts, []);

  const categoryProducts = useMemo(() => {
    return productsState.data?.filter((product) => product.category?.id === categoryId) ?? [];
  }, [productsState.data, categoryId]);

  useSeo({
    title: `${categoryState.data?.name ?? 'Category'} | Printing3D Studio`,
    description: categoryState.data?.description ?? 'Shop curated 3D printing products in this category.',
    url: window.location.href,
  });

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Category</span>
          <h1>{categoryState.data?.name ?? 'Category'}</h1>
          <p>{categoryState.data?.description}</p>
        </div>
        {productsState.loading ? (
          <p>Loading products…</p>
        ) : productsState.error ? (
          <p className="status-error">{productsState.error}</p>
        ) : categoryProducts.length === 0 ? (
          <div className="empty-state-card">
            <p className="eyebrow">No products yet</p>
            <h2>We’re still curating this category.</h2>
            <p>Check back soon for more premium 3D printing materials.</p>
          </div>
        ) : (
          <div className="grid-columns">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
