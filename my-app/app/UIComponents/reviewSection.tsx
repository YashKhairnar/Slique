'use client'
import { useState } from 'react';
import { FaStar, FaUserCircle } from 'react-icons/fa';
import { BsThreeDots } from 'react-icons/bs';

// Sample review data (replace with your actual data)
const REVIEWS = [
  {
    id: 1,
    user: "Sarah Johnson",
    rating: 5,
    date: "2025-01-20",
    comment: "Amazing to work with! Very professional and creative. The photos turned out better than I could have imagined.",
    projectType: "Commercial Shoot",
    userImage: null // Add user image URL if available
  },
  {
    id: 2,
    user: "Michael Chen",
    rating: 4,
    date: "2025-01-15",
    comment: "Great experience overall. Communication was excellent and delivered the project on time.",
    projectType: "Fashion Photography",
    userImage: null
  },
  // Add more reviews as needed
];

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

const ReviewCard = ({ review }: { review: typeof REVIEWS[0] }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          {review.userImage ? (
            <img
              src={review.userImage}
              alt={review.user}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <FaUserCircle className="w-12 h-12 text-gray-400" />
          )}
          <div>
            <h3 className="font-medium text-gray-900">{review.user}</h3>
            <p className="text-sm text-gray-500">{review.projectType}</p>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={review.rating} />
              <span className="text-sm text-gray-500">
                {review.date}
              </span>
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <BsThreeDots className="w-5 h-5" />
        </button>
      </div>
      <p className="text-gray-600 leading-relaxed">{review.comment}</p>
    </div>
  );
};

const ReviewsSection = () => {
  const [sortBy, setSortBy] = useState('newest');
  const averageRating = REVIEWS.reduce((acc, review) => acc + review.rating, 0) / REVIEWS.length;

  return (
<<<<<<< HEAD
    <div className="w-full px-4 py-8">
=======
    <div className=" relative w-full mx-auto p-6">
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Client Reviews</h2>
          <div className="flex items-center gap-2 mt-2">
            <StarRating rating={Math.round(averageRating)} />
            <span className="text-gray-600">
              {averageRating.toFixed(1)} ({REVIEWS.length} reviews)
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
        {REVIEWS.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Load More Button */}
      {REVIEWS.length > 4 && (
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