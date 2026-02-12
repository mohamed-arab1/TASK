import { Header, Footer } from '@/components/layout';
import {
  ProductDetailsBanner,
  Breadcrumb,
  ProductDetails,
  RatingReviews,
  SimilarItems,
} from '@/components/product';

export default function ProductDetailsPage() {
  return (
    <>
      <Header />
      <main className="w-full m-0 p-0">
        <ProductDetailsBanner />
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Our Category', href: '/category' },
            { label: 'Product Details' },
          ]}
        />
        <ProductDetails />
        <RatingReviews />
        <SimilarItems />
      </main>
      <Footer />
    </>
  );
}


