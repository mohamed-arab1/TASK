'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Heart, Plus, Minus } from 'lucide-react';

export function ProductDetails() {
  const [selectedColor, setSelectedColor] = useState('light-blue');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const colors = [
    { id: 'red', name: 'Red', value: '#EF4444' },
    { id: 'light-blue', name: 'Blue', value: '#93C5FD' },
    { id: 'olive', name: 'Olive', value: '#84CC16' },
    { id: 'light-blue-2', name: 'Light Blue', value: '#BFDBFE' },
    { id: 'dark-grey', name: 'Dark Grey', value: '#4B5563' },
  ];

  const thumbnails = [
    { id: 0, color: 'white' },
    { id: 1, color: 'red' },
    { id: 2, color: 'black', hasMore: true },
  ];

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const price = 300.00;
  const originalPrice = 360.00;
  const totalPrice = price * quantity;

  return (
    <section className="w-full bg-white py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Section - Product Image Gallery */}
          <div className="relative">
            {/* Main Product Image */}
            <div className="relative w-full aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
              <img
                src="https://via.placeholder.com/600x600/93C5FD/FFFFFF?text=Product+Image"
                alt="Product"
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Buttons */}
              <button
                type="button"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5 text-gray-700" strokeWidth={2} />
              </button>
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#D4A574] hover:bg-[#C89664] flex items-center justify-center transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5 text-white" strokeWidth={2} />
              </button>

              {/* Decorative Hanger Icon */}
              <div className="absolute bottom-4 left-4 opacity-10">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2H18C19.1 2 20 2.9 20 4V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V4C4 2.9 4.9 2 6 2Z" />
                  <path d="M8 6H16" />
                </svg>
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-3">
              {thumbnails.map((thumb) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setSelectedImage(thumb.id)}
                  className={`relative w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === thumb.id
                      ? 'border-[#D4A574]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundColor:
                        thumb.color === 'white'
                          ? '#FFFFFF'
                          : thumb.color === 'red'
                            ? '#EF4444'
                            : '#000000',
                    }}
                  />
                  {thumb.hasMore && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">+2</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Section - Product Information */}
          <div className="relative">
            {/* Top Right Icons */}
            <div className="absolute top-0 right-0 flex gap-4 z-10">
              <button
                type="button"
                className="w-10 h-10 rounded-full border-2 border-[#D4A574] flex items-center justify-center hover:bg-[#D4A574] hover:text-white transition-colors text-[#D4A574]"
                aria-label="Add to bag"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={2} />
              </button>
              <button
                type="button"
                className="w-10 h-10 rounded-full border-2 border-[#D4A574] flex items-center justify-center hover:bg-[#D4A574] hover:text-white transition-colors text-[#D4A574]"
                aria-label="Add to wishlist"
              >
                <Heart className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {/* Category Tag */}
              <div className="inline-flex">
                <span className="bg-[#D4A574] text-gray-800 text-sm font-medium px-3 py-1 rounded-lg">
                  T-Shirt
                </span>
              </div>

              {/* Product Title */}
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
                J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue
              </h1>

              {/* Price Information */}
              <div className="flex flex-col gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl md:text-4xl font-bold text-gray-800">
                    ${price.toFixed(2)}
                  </span>
                  <span className="text-xl text-gray-400 line-through">
                    ${originalPrice.toFixed(2)}
                  </span>
                </div>
                <p className="text-sm text-gray-400">
                  This price is exclusive of taxes.
                </p>
              </div>

              {/* Product Description */}
              <p className="text-base text-gray-400 leading-relaxed">
                Lorem ipsum dolor sit, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum
                dolor sit amet, diam nonummy
              </p>

              {/* Type Dropdown */}
              <div className="flex flex-col gap-2">
                <label htmlFor="type" className="text-sm font-semibold text-gray-800">
                  Type
                </label>
                <select
                  id="type"
                  className="px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-[#D4A574] focus:ring-2 focus:ring-[#D4A574]/20 bg-white"
                >
                  <option value="cotton">Cotton</option>
                  <option value="polyester">Polyester</option>
                  <option value="blend">Blend</option>
                </select>
              </div>

              {/* Size Dropdown */}
              <div className="flex flex-col gap-2">
                <label htmlFor="size" className="text-sm font-semibold text-gray-800">
                  Size
                </label>
                <select
                  id="size"
                  className="px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-[#D4A574] focus:ring-2 focus:ring-[#D4A574]/20 bg-white"
                >
                  <option value="s">S</option>
                  <option value="m">M</option>
                  <option value="l">L</option>
                  <option value="xl">XL</option>
                  <option value="2xl">2XL</option>
                </select>
              </div>

              {/* Colors Section */}
              <div className="flex flex-col gap-3">
                <label className="text-sm font-semibold text-gray-800">Colors</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3">
                    {colors.map((color) => (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColor(color.id)}
                        className={`relative w-10 h-10 rounded-full transition-all ${
                          selectedColor === color.id
                            ? 'ring-2 ring-gray-700 ring-offset-2'
                            : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-2'
                        }`}
                        style={{ backgroundColor: color.value }}
                        aria-label={`Select ${color.name} color`}
                      />
                    ))}
                  </div>
                  {selectedColor && (
                    <span className="text-sm text-gray-600">
                      {colors.find((c) => c.id === selectedColor)?.name}
                    </span>
                  )}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex flex-col gap-3">
                <label className="text-sm font-semibold text-gray-800">
                  Quantity (${price.toFixed(2)} for Piece)
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(-1)}
                      className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-5 w-5 text-gray-700" strokeWidth={2} />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity.toString().padStart(2, '0')}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 h-10 text-center border-2 border-gray-200 rounded-lg text-base font-medium focus:outline-none focus:border-[#D4A574] focus:ring-2 focus:ring-[#D4A574]/20"
                    />
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(1)}
                      className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-5 w-5 text-gray-700" strokeWidth={2} />
                    </button>
                  </div>
                  <span className="text-xl font-bold text-gray-800">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Add To Cart Button */}
              <button
                type="button"
                className="w-full bg-[#D4A574] hover:bg-[#C89664] text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-colors"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={2} />
                <span>Add To Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

