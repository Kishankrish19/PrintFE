import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { siteConfig } from '../config/site.config';

const adminNavigation = [
  { label: 'Dashboard', to: '/admin/dashboard' },
  { label: 'Products', to: '/admin/products' },
  { label: 'Categories', to: '/admin/categories' },
  { label: 'Banners', to: '/admin/banners' },
];

type Props = {
  children: ReactNode;
};

export function AdminShell({ children }: Props) {
  return (
    <div className="admin-shell theme-root">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <span className="brand-mark">3D</span>
          <div>
            <strong>{siteConfig.brand.shortName}</strong>
            <p>Admin workspace</p>
          </div>
        </div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {adminNavigation.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `admin-nav__link ${isActive ? 'active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar__footer">
          <span>Built for scalable storefront operations.</span>
        </div>
      </aside>
      <div className="admin-content">
        <header className="admin-topbar">
          <div>
            <h1>Admin dashboard</h1>
            <p>Manage products, categories, banners and storefront content.</p>
          </div>
          <div className="admin-topbar__actions">
            <a href="/" className="ghost-button">
              Visit store
            </a>
          </div>
        </header>
        <section className="admin-page-content">{children}</section>
      </div>
    </div>
  );
}
