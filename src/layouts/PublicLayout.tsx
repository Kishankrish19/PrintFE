import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site.config';

type Props = {
  children: ReactNode;
};

export function AppShell({ children }: Props) {
  return (
    <div className="page-shell theme-root">
      <header className="site-header">
        <div className="site-header__inner">
          <Link to={siteConfig.links.home} className="brand-link">
            <span className="brand-mark">3D</span>
            <div>
              <span className="brand-name">{siteConfig.brand.name}</span>
              <span className="brand-tag">{siteConfig.brand.description}</span>
            </div>
          </Link>
          <nav className="site-navigation" aria-label="Primary navigation">
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} to={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="site-actions">
            <Link to={siteConfig.links.wishlist} className="ghost-button">
              Wishlist
            </Link>
            <Link to={siteConfig.links.cart} className="button button--small">
              Cart
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <p>{siteConfig.footer.copyright}</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <Link to={siteConfig.footer.terms} className="footer-link">
              Terms
            </Link>
            <Link to={siteConfig.footer.privacy} className="footer-link">
              Privacy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
