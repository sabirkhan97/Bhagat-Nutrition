export interface Product {
  id: string;
  slug: string;
  name: string;
  brandId: string;
  categoryId: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  weight: string;
  badge?: string;
  featured: boolean;
  newArrival: boolean;
  stock: boolean;
  tags: string[];
  goalIds: string[];
  description: string;
  highlights: string[];
  flavors: string[];
  sizes: string[];
  image: string;
  imageHover?: string;
  images: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  variant: string;
}

export interface CheckoutAddress {
  fullName: string;
  email: string;
  mobile: string;
  houseNumber: string;
  addressLine: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
}
