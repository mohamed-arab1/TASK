'use client';

import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Heart, Star } from 'lucide-react';

interface Product {
  id: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  title: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  colors: string[];
  isInCart?: boolean;
  isInWishlist?: boolean;
}

export function SimilarItems() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const products: Product[] = [
    {
      id: 1,
      image: 'https://via.placeholder.com/300x300/000000/FFFFFF?text=Black+Dress',
      category: 'Dresses',
      rating: 4.5,
      reviewCount: 2910,
      title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello..",
      price: 900,
      colors: ['#D4A574', '#000000', '#FFFFFF'],
      isInCart: false,
      isInWishlist: false,
    },
    {
      id: 2,
      image: 'https://via.placeholder.com/300x300/FFFFFF/000000?text=White+Shirt',
      category: 'Dresses',
      rating: 4.5,
      reviewCount: 2910,
      title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello..",
      price: 900,
      originalPrice: 1300,
      discount: 25,
      colors: ['#D4A574', '#000000', '#FFFFFF'],
      isInCart: false,
      isInWishlist: false,
    },
    {
      id: 3,
      image: 'https://via.placeholder.com/300x300/8B4513/FFFFFF?text=Brown+Shirt',
      category: 'Dresses',
      rating: 4.5,
      reviewCount: 2910,
      title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello..",
      price: 900,
      colors: ['#D4A574', '#000000', '#FFFFFF'],
      isInCart: true,
      isInWishlist: true,
    },
    {
      id: 4,
      image: 'https://via.placeholder.com/300x300/808080/FFFFFF?text=Grey+Hoodie',
      category: 'Dresses',
      rating: 4.5,
      reviewCount: 2910,
      title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello..",
      price: 900,
      originalPrice: 1300,
      discount: 25,
      colors: ['#D4A574', '#000000', '#FFFFFF'],
      isInCart: false,
      isInWishlist: false,
    },
    {
      id: 5,
      image: 'https://via.placeholder.com/300x300/808080/FFFFFF?text=Grey+Hoodie',
      category: 'Dresses',
      rating: 4.5,
      reviewCount: 2910,
      title: "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello..",
      price: 900,
      originalPrice: 1300,
      discount: 25,
      colors: ['#D4A574', '#000000', '#FFFFFF'],
      isInCart: false,
      isInWishlist: false,
    },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320; // card width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      updateScrollButtons();
    }
  };

  const updateScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <section className="w-full bg-white py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 inline-block relative pb-2">
            Similar Items
            <span className="absolute bottom-0 left-0 w-16 h-0.5 bg-[#D4A574]"></span>
          </h2>
        </div>

        {/* Product Cards Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={updateScrollButtons}
            className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-[280px] md:w-[300px] bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Product Image */}
                <div className="relative aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Discount Badge */}
                  {product.discount && (
                    <div className="absolute top-3 left-3 bg-[#D4A574] text-white text-xs font-semibold px-2 py-1 rounded">
                      {product.discount}% OFF
                    </div>
                  )}

                  {/* Action Icons */}
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      type="button"
                      className={`w-8 h-8 rounded flex items-center justify-center transition-colors ${
                        product.isInCart
                          ? 'bg-green-500 text-white'
                          : 'bg-white border border-[#D4A574] text-[#D4A574] hover:bg-[#D4A574] hover:text-white'
                      }`}
                      aria-label={product.isInCart ? 'Remove from cart' : 'Add to cart'}
                    >
                      <ShoppingBag
                        className={`h-4 w-4 ${product.isInCart ? 'fill-white' : ''}`}
                        strokeWidth={2}
                      />
                    </button>
                    <button
                      type="button"
                      className={`w-8 h-8 rounded flex items-center justify-center transition-colors ${
                        product.isInWishlist
                          ? 'bg-green-500 text-white'
                          : 'bg-white border border-[#D4A574] text-[#D4A574] hover:bg-[#D4A574] hover:text-white'
                      }`}
                      aria-label={product.isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart
                        className={`h-4 w-4 ${product.isInWishlist ? 'fill-white' : ''}`}
                        strokeWidth={2}
                      />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-4 flex flex-col gap-2">
                  {/* Category */}
                  <p className="text-xs text-gray-400">{product.category}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-[#D4A574] text-[#D4A574]" strokeWidth={0} />
                    <span className="text-xs text-gray-400">
                      {product.rating} ({product.reviewCount.toLocaleString()})
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[2.5rem]">
                    {product.title}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-base md:text-lg font-bold text-gray-800">
                      AED {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        AED {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* Color Swatches */}
                  <div className="flex items-center gap-2 mt-1">
                    {product.colors.slice(0, 3).map((color, index) => (
                      <div
                        key={index}
                        className="w-5 h-5 rounded-full border border-gray-200"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <span className="text-xs text-gray-400">+2</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                canScrollLeft
                  ? 'bg-gray-200 hover:bg-gray-300 text-gray-600'
                  : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }`}
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                canScrollRight
                  ? 'bg-[#D4A574] hover:bg-[#C89664] text-white'
                  : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }`}
              aria-label="Scroll right"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

