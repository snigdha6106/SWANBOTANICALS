import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ananya R.",
    text: "The only skincare brand I trust for my sensitive skin.",
    rating: 5
  },
  {
    id: 2,
    name: "Priya M.",
    text: "GLOHA Hair Oil transformed my damaged hair in just 3 weeks!",
    rating: 5
  },
  {
    id: 3,
    name: "Kavya S.",
    text: "Natural, effective, and beautifully packaged. Swan Botanicals is pure luxury.",
    rating: 5
  }
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={`${
            i < rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
};

export const SocialProof = () => {
  return (
    <section className="py-16 bg-sage-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl text-sage-800 mb-4">
            Loved by thousands of customers
          </h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Join our community of satisfied customers who have transformed their skincare routine with our natural botanical products.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-lg p-6 shadow-sm border border-sage-100 text-center"
            >
              <StarRating rating={testimonial.rating} />
              <blockquote className="text-sage-700 mb-4 italic">
                "{testimonial.text}"
              </blockquote>
              <cite className="text-sage-600 font-medium text-sm">
                – {testimonial.name}
              </cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
