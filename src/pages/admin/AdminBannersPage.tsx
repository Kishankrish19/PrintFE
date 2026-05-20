import { useState, type FormEvent } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getBanners, createBanner, deleteBanner } from '../../api/banners';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

export default function AdminBannersPage() {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const bannersState = useFetch(getBanners, []);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await createBanner({ title, subtitle, image_url: imageUrl, target_url: targetUrl, is_active: true });
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setTargetUrl('');
    window.location.reload();
  }

  async function handleDelete(bannerId: string) {
    if (!window.confirm('Delete this banner?')) return;
    await deleteBanner(bannerId);
    window.location.reload();
  }

  return (
    <div className="admin-section">
      <div className="admin-section__header">
        <div>
          <span className="eyebrow">Banner management</span>
          <h2>Promotional banners</h2>
        </div>
      </div>
      <div className="admin-grid">
        <Card>
          <form className="admin-form" onSubmit={handleCreate}>
            <Input label="Title" value={title} onChange={(event) => setTitle(event.target.value)} required />
            <Input label="Subtitle" value={subtitle} onChange={(event) => setSubtitle(event.target.value)} />
            <Input label="Image URL" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} required />
            <Input label="Target URL" value={targetUrl} onChange={(event) => setTargetUrl(event.target.value)} />
            <Button type="submit">Create banner</Button>
          </form>
        </Card>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Subtitle</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bannersState.data?.map((banner) => (
                <tr key={banner.id}>
                  <td>{banner.title}</td>
                  <td>{banner.subtitle}</td>
                  <td>
                    <Button variant="danger" size="small" onClick={() => handleDelete(banner.id)}>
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
