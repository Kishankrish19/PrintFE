import { useState, type FormEvent } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getAllCategories, createCategory, deleteCategory } from '../../api/categories';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

export default function AdminCategoriesPage() {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const categoriesState = useFetch(getAllCategories, []);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await createCategory({ name, slug });
    setName('');
    setSlug('');
    window.location.reload();
  }

  async function handleDelete(categoryId: string) {
    if (!window.confirm('Delete this category?')) return;
    await deleteCategory(categoryId);
    window.location.reload();
  }

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <span className="eyebrow">Category management</span>
          <h2>Categories</h2>
        </div>
      </div>
      <div className="admin-grid">
        <Card>
          <form className="admin-form" onSubmit={handleCreate}>
            <Input label="Category name" value={name} onChange={(event) => setName(event.target.value)} required />
            <Input label="Slug" value={slug} onChange={(event) => setSlug(event.target.value)} />
            <Button type="submit">Create category</Button>
          </form>
        </Card>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categoriesState.data?.map((category) => (
                <tr key={category.id}>
                  <td>{category.name}</td>
                  <td>{category.slug}</td>
                  <td>
                    <Button variant="danger" size="small" onClick={() => handleDelete(category.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
