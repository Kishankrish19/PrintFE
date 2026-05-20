import { useFetch } from '../../hooks/useFetch';
import { getWishlist, removeWishlistItem } from '../../api/wishlist';
import { useSeo } from '../../hooks/useSeo';
import { ProductCard } from '../../components/ProductCard';

export default function WishlistPage() {
  const wishlistState = useFetch(getWishlist, []);

  useSeo({
    title: 'Wishlist | Printing3D Studio',
    description: 'Review your saved 3D printing items and move them to cart when ready to order.',
    url: window.location.href,
  });

  async function handleRemove(itemId: string) {
    await removeWishlistItem(itemId);
    window.location.reload();
  }

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Wishlist</span>
          <h1>Saved items</h1>
        </div>
        {wishlistState.loading ? (
          <p>Loading favorites…</p>
        ) : wishlistState.error ? (
          <p className="status-error">{wishlistState.error}</p>
        ) : wishlistState.data?.length === 0 ? (
          <div className="empty-state-card">
            <p className="eyebrow">No saved products</p>
            <h2>Your wishlist is empty.</h2>
            <p>Explore products and save items as you shop.</p>
          </div>
        ) : (
          <div className="grid-columns">
            {wishlistState.data?.map((item) => (
              <article className="wishlist-card" key={item.id}>
                <ProductCard product={item.product ?? { id: item.productId, name: 'Product', description: '', thumbnailUrl: '', variants: [] }} />
                <button className="button button--ghost" type="button" onClick={() => handleRemove(item.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
