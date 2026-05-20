import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getAllCategories } from '../../api/categories';
import { getProductById, createProduct, updateProduct } from '../../api/products';
import { useFetch } from '../../hooks/useFetch';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { ProductRequestDTO, CategoryResponseDTO } from '../../types';

export default function AdminProductFormPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [formState, setFormState] = useState<ProductRequestDTO>({
    name: '',
    slug: '',
    description: '',
    category_id: '',
    is_featured: false,
  });

  const categoryState = useFetch(getAllCategories, []);
  const productState = useFetch(() => (productId ? getProductById(productId) : Promise.resolve(null)), [productId]);

  useEffect(() => {
    if (productState.data && productId) {
      setFormState({
        name: productState.data.name ?? '',
        slug: productState.data.slug ?? '',
        description: productState.data.description ?? '',
        category_id: productState.data.category?.id,
        thumbnail_url: productState.data.thumbnailUrl ?? '',
        is_featured: productState.data.isFeatured ?? false,
      });
    }
  }, [productId, productState.data]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      if (productId) {
        await updateProduct(productId, formState);
      } else {
        await createProduct(formState);
      }
      navigate('/admin/products');
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <span className="eyebrow">Product editor</span>
          <h2>{productId ? 'Edit product' : 'Create new product'}</h2>
        </div>
      </div>
      <Card>
        <form className="admin-form" onSubmit={handleSubmit}>
          <Input
            label="Product name"
            value={formState.name}
            onChange={(event) => setFormState({ ...formState, name: event.target.value })}
            required
          />
          <Input
            label="Slug"
            value={formState.slug}
            onChange={(event) => setFormState({ ...formState, slug: event.target.value })}
          />
          <Input
            label="Thumbnail URL"
            value={formState.thumbnail_url ?? ''}
            onChange={(event) => setFormState({ ...formState, thumbnail_url: event.target.value })}
          />
          <label className="field">
            <span className="field-label">Category</span>
            <select
              className="field-input"
              value={formState.category_id ?? ''}
              onChange={(event) => setFormState({ ...formState, category_id: event.target.value })}
            >
              <option value="">Select category</option>
              {categoryState.data?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="field-label">Featured</span>
            <input
              type="checkbox"
              checked={formState.is_featured ?? false}
              onChange={(event) => setFormState({ ...formState, is_featured: event.target.checked })}
            />
          </label>
          <label className="field">
            <span className="field-label">Description</span>
            <textarea
              className="field-input"
              rows={4}
              value={formState.description}
              onChange={(event) => setFormState({ ...formState, description: event.target.value })}
            />
          </label>
          <div className="form-footer">
            <Button type="submit">Save product</Button>
            <Button variant="secondary" type="button" onClick={() => navigate('/admin/products')}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
