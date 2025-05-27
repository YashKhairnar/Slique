'use client'
import { useState } from 'react';
import { FaStar, FaUserCircle } from 'react-icons/fa';
import Image from 'next/image';

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <FaStar
          key={index}
          className={`w-4 h-4 ${
            index < rating ? 'text-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-gray-200 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          {review.userImage ? (
            <Image
              src={review.client.user.image}
              alt={'P'}
              className="w-12 h-12 rounded-full object-cover"
              width={50}
            />
          ) : (
            <FaUserCircle className="w-12 h-12 text-gray-400" />
          )}
          <div>
            <h3 className="font-bold text-gray-900">{review?.client?.companyName}</h3>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={review.rating} />
              <span className="text-sm text-gray-500">
                {new Date(review.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="text-gray-600 leading-relaxed">{review.comment}</p>
    </div>
  );
};

const ReviewsSection = ({reviews}) => {
  const [sortBy, setSortBy] = useState('newest');
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  return (
    <div className=" relative w-full mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Client Reviews</h2>
          <div className="flex items-center gap-2 mt-2">
            <StarRating rating={Math.round(averageRating)} />
            <span className="text-gray-600">
              {averageRating.toFixed(1)} ({reviews.length} reviews)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="p-2 border rounded-md text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <option value="newest">Most Recent</option>
            <option value="highest">Highest Rated</option>
            <option value="lowest">Lowest Rated</option>
          </select>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="p-2 text-center text-black-500 bg-gray-100">
            <p>No reviews yet</p>
          </div>
        ) : (
          reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))
        )}
      </div>

      {/* Load More Button */}
      {reviews.length > 4 && (
        <div className="text-center mt-8">
          <button className="px-6 py-2 border-2 border-gray-900 text-gray-900 rounded-md hover:bg-gray-900 hover:text-white transition-colors duration-200">
            Load More Reviews
          </button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;