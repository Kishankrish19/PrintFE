import { useFetch } from '../../hooks/useFetch';
import { getAllProducts } from '../../api/products';
import { getAllCategories } from '../../api/categories';
import { getBanners } from '../../api/banners';
import { Card } from '../../components/ui/Card';

export default function AdminDashboardPage() {
  const productsState = useFetch(getAllProducts, []);
  const categoriesState = useFetch(getAllCategories, []);
  const bannersState = useFetch(getBanners, []);

  return (
    <div className="admin-dashboard">
      <h2>Operations summary</h2>
      <div className="dashboard-grid">
        <Card>
          <span className="eyebrow">Products</span>
          <h3>{productsState.data?.length ?? '—'}</h3>
        </Card>
        <Card>
          <span className="eyebrow">Categories</span>
          <h3>{categoriesState.data?.length ?? '—'}</h3>
        </Card>
        <Card>
          <span className="eyebrow">Banners</span>
          <h3>{bannersState.data?.length ?? '—'}</h3>
        </Card>
      </div>
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Insights</span>
          <h3>Recent management activity</h3>
        </div>
        <div className="dashboard-panel">
          <p>Use the left navigation to manage catalog entries, banners, and product metadata.</p>
          <p>The API integration is configured for production readiness with reusable service hooks.</p>
        </div>
      </section>
    </div>
  );
}
