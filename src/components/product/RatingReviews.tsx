'use client';

import { Star, MessageCircle } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  timeAgo: string;
}

interface StarDistribution {
  stars: number;
  percentage: number;
}

export function RatingReviews() {
  const averageRating = 4.5;
  const totalReviews = 3000;
  const starDistributions: StarDistribution[] = [
    { stars: 5, percentage: 67 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 6 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 9 },
  ];

  const reviews: Review[] = [
    {
      id: 1,
      name: 'Alex Daewn',
      rating: 4.5,
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed',
      timeAgo: '4 months ago',
    },
    {
      id: 2,
      name: 'Alex Daewn',
      rating: 4.5,
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed',
      timeAgo: '4 months ago',
    },
    {
      id: 3,
      name: 'Alex Daewn',
      rating: 4.5,
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed',
      timeAgo: '4 months ago',
    },
    {
      id: 4,
      name: 'Alex Daewn',
      rating: 4.5,
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed',
      timeAgo: '4 months ago',
    },
  ];

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, index) => {
          if (index < fullStars) {
            return (
              <Star
                key={index}
                className="h-4 w-4 fill-[#D4A574] text-[#D4A574]"
                strokeWidth={0}
              />
            );
          } else if (index === fullStars && hasHalfStar) {
            return (
              <div key={index} className="relative h-4 w-4">
                <Star
                  className="absolute h-4 w-4 fill-gray-200 text-gray-200"
                  strokeWidth={0}
                />
                <div className="absolute left-0 top-0 h-4 w-2 overflow-hidden">
                  <Star
                    className="h-4 w-4 fill-[#D4A574] text-[#D4A574]"
                    strokeWidth={0}
                  />
                </div>
              </div>
            );
          } else {
            return (
              <Star
                key={index}
                className="h-4 w-4 fill-gray-200 text-gray-200"
                strokeWidth={0}
              />
            );
          }
        })}
      </div>
    );
  };

  return (
    <section className="w-full bg-white py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-black inline-block relative pb-2">
            Rating & Reviews
            <span className="absolute bottom-0 left-0 w-16 h-0.5 bg-[#D4A574]"></span>
          </h2>
        </div>

        {/* Rating Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Average Rating */}
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl md:text-6xl font-bold text-black">{averageRating}</span>
              <span className="text-2xl md:text-3xl text-gray-600">/5</span>
            </div>
            {renderStars(averageRating)}
          </div>

          {/* Star Distribution */}
          <div className="flex flex-col gap-3">
            {starDistributions.map((dist) => (
              <div key={dist.stars} className="flex items-center gap-3">
                <div className="flex items-center gap-1 min-w-[60px]">
                  <span className="text-sm font-medium text-[#D4A574]">★</span>
                  <span className="text-sm font-medium text-black">{dist.stars}</span>
                </div>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4A574] rounded-full"
                    style={{ width: `${dist.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-600 min-w-[40px] text-right">
                  {dist.percentage}%
                </span>
              </div>
            ))}
          </div>

          {/* Total Reviews & Add Comment Button */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Total Reviews</p>
              <p className="text-3xl md:text-4xl font-bold text-black">
                {(totalReviews / 1000).toFixed(1)}K
              </p>
            </div>
            <button
              type="button"
              className="bg-[#D4A574] hover:bg-[#C89664] text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
            >
              <span>Add Comment</span>
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Individual Reviews */}
        <div className="flex flex-col gap-6 md:gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-gray-200 pb-6 md:pb-8 last:border-b-0">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-base md:text-lg font-bold text-black">{review.name}</h3>
                  {renderStars(review.rating)}
                </div>
                <span className="text-sm text-gray-500">{review.timeAgo}</span>
              </div>
              <p className="text-sm md:text-base text-black leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>

        {/* View More Comments Button */}
        <div className="flex justify-center mt-8 md:mt-12">
          <button
            type="button"
            className="bg-[#D4A574] hover:bg-[#C89664] text-white font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            View More Comments
          </button>
        </div>
      </div>
    </section>
  );
}

