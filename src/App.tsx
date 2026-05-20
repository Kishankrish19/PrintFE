import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './layouts/PublicLayout';
import { LoadingPage } from './pages/public/LoadingPage';
import { NotFoundPage } from './pages/public/NotFoundPage';

const HomePage = lazy(() => import('./pages/public/HomePage'));
const ShopPage = lazy(() => import('./pages/public/ShopPage'));
const ProductDetailsPage = lazy(() => import('./pages/public/ProductDetailsPage'));
const FeaturedPage = lazy(() => import('./pages/public/FeaturedPage'));
const BestSellersPage = lazy(() => import('./pages/public/BestSellersPage'));
const CategoryPage = lazy(() => import('./pages/public/CategoryPage'));
const WishlistPage = lazy(() => import('./pages/public/WishlistPage'));
const CartPage = lazy(() => import('./pages/public/CartPage'));
const CheckoutPage = lazy(() => import('./pages/public/CheckoutPage'));
const OrderHistoryPage = lazy(() => import('./pages/public/OrderHistoryPage'));
const AuthPage = lazy(() => import('./pages/public/AuthPage'));
const TermsPage = lazy(() => import('./pages/public/TermsPage'));
const PrivacyPage = lazy(() => import('./pages/public/PrivacyPage'));

export default function App() {
  return (
    <AppShell>
      <Suspense fallback={<LoadingPage />}> 
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ShopPage />} />
          <Route path="/products/:productId" element={<ProductDetailsPage />} />
          <Route path="/featured" element={<FeaturedPage />} />
          <Route path="/best-sellers" element={<BestSellersPage />} />
          <Route path="/categories/:categoryId" element={<CategoryPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}

