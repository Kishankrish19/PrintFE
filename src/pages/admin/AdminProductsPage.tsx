import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { getAllProducts, deleteProduct } from '../../api/products';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export default function AdminProductsPage() {
  const productsState = useFetch(getAllProducts, []);

  async function handleDelete(productId: string) {
    if (!window.confirm('Delete this product permanently?')) return;
    await deleteProduct(productId);
    window.location.reload();
  }

  const sortedProducts = useMemo(() => {
    return productsState.data ? [...productsState.data].sort((a, b) => (a.name ?? '').localeCompare(b.name ?? '')) : [];
  }, [productsState.data]);

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <span className="eyebrow">Product management</span>
          <h2>Products</h2>
        </div>
        <Link className="button" to="new">
          Create product
        </Link>
      </div>
      {productsState.loading ? (
        <p>Loading products…</p>
      ) : productsState.error ? (
        <p className="status-error">{productsState.error}</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category?.name ?? 'Uncategorized'}</td>
                  <td>{product.isFeatured ? 'Yes' : 'No'}</td>
                  <td>
                    <div className="inline-actions">
                      <Link className="button button--ghost button--small" to={`${product.id}/edit`}>
                        Edit
                      </Link>
                      <Button variant="danger" size="small" onClick={() => handleDelete(product.id)}>
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
