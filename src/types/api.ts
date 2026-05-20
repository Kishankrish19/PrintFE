export interface ProductImageDTO {
  id: string;
  imageUrl: string;
  displayOrder?: number;
  isThumbnail?: boolean;
}

export interface ProductVariantDTO {
  id: string;
  sku?: string;
  variantName?: string;
  color?: string;
  materialType?: string;
  dimensions?: Record<string, unknown>;
  weight?: number;
  price?: number;
  discountPercent?: number;
  customizable?: boolean;
  printingTime?: string;
  printDifficulty?: string;
  stock?: number;
}

export interface CategoryResponseDTO {
  id: string;
  name?: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  parentCategoryId?: string;
}

export interface ProductResponseDTO {
  id: string;
  name?: string;
  slug?: string;
  description?: string;
  thumbnailUrl?: string;
  isFeatured?: boolean;
  visibilityStatus?: string;
  category?: CategoryResponseDTO;
  variants?: ProductVariantDTO[];
  images?: ProductImageDTO[];
  tags?: string[];
}

export interface CartItemRequestDTO {
  quantity: number;
  variant_id: string;
}

export interface CartItemResponseDTO {
  id: string;
  variantId: string;
  quantity?: number;
  priceAtTime?: number;
  variant?: ProductVariantDTO;
}

export interface WishlistRequestDTO {
  product_id: string;
}

export interface WishlistResponseDTO {
  id: string;
  productId: string;
  product?: ProductResponseDTO;
}

export interface OtpRequestDTO {
  mobile: string;
}

export interface OtpVerifyDTO {
  mobile: string;
  otp: string;
}

export interface AuthResponseDTO {
  accessToken: string;
  tokenType?: string;
  expiresIn?: number;
}

export interface ReviewDTO {
  id: string;
  rating?: number;
  comment?: string;
  date?: string;
  product_id?: string;
  user_id?: string;
}

export interface OrderItemResponseDTO {
  id: string;
  variantId: string;
  quantity?: number;
  priceAtPurchase?: number;
}

export interface OrderRequestDTO {
  deliveryAddress?: string;
}

export interface OrderResponseDTO {
  id: string;
  userId?: string;
  totalAmount?: number;
  paymentStatus?: string;
  orderStatus?: string;
  deliveryAddress?: string;
  createdAt?: string;
  items?: OrderItemResponseDTO[];
}

export interface PromotionalBannerRequestDTO {
  title: string;
  subtitle?: string;
  image_url: string;
  target_url?: string;
  display_order?: number;
  is_active?: boolean;
}

export interface PromotionalBannerResponseDTO {
  id: string;
  title?: string;
  subtitle?: string;
  imageUrl?: string;
  targetUrl?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export interface CategoryRequestDTO {
  name: string;
  slug?: string;
  description?: string;
  image_url?: string;
  parent_category_id?: string;
}

export interface ProductRequestDTO {
  name: string;
  slug?: string;
  description?: string;
  variants?: ProductVariantDTO[];
  images?: ProductImageDTO[];
  tags?: string[];
  category_id?: string;
  thumbnail_url?: string;
  is_featured?: boolean;
  visibility_status?: string;
}
