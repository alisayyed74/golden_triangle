import { MapPin, Clock, Star } from "lucide-react";

const tours = [
  {
    title: "Golden Triangle Tour",
    location: "Delhi • Agra • Jaipur",
    duration: "5 Days / 4 Nights",
    price: "$799",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1597047084897-51e81819a499"
  },
  {
    title: "Rishikesh Adventure",
    location: "Rishikesh, Uttarakhand",
    duration: "3 Days / 2 Nights",
    price: "$399",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23"
  },
  {
    title: "Ladakh Road Trip",
    location: "Leh • Nubra • Pangong",
    duration: "7 Days / 6 Nights",
    price: "$999",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32"
  },
  {
    title: "Mumbai City Tour",
    location: "Mumbai, Maharashtra",
    duration: "2 Days / 1 Night",
    price: "$199",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f"
  }
];

function Tours() {
  return (
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen">

      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-blue-600 mb-6">
          Explore Incredible Tours
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover unforgettable destinations with our curated travel tours.
          From mountains to beaches, adventure awaits you.
        </p>
      </section>

      {/* Tours Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {tours.map((tour, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              <img
                src={tour.image}
                alt={tour.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="text-xl font-semibold mb-2">
                  {tour.title}
                </h3>

                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <MapPin size={16} className="mr-1" />
                  {tour.location}
                </div>

                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <Clock size={16} className="mr-1" />
                  {tour.duration}
                </div>

                <div className="flex items-center text-yellow-500 text-sm mb-4">
                  <Star size={16} className="mr-1" />
                  {tour.rating}
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-bold text-lg">
                    {tour.price}
                  </span>

                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    View
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto text-center px-6">

          <h2 className="text-3xl font-bold mb-12">
            Why Travel With Us
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div>
              <h3 className="font-semibold mb-2">Best Price</h3>
              <p className="text-gray-500 text-sm">
                Affordable travel packages for everyone.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Expert Guides</h3>
              <p className="text-gray-500 text-sm">
                Professional and friendly tour guides.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-500 text-sm">
                Always available customer support.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Easy Booking</h3>
              <p className="text-gray-500 text-sm">
                Quick and simple booking process.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20">

        <h2 className="text-4xl font-bold mb-6">
          Ready For Your Next Adventure?
        </h2>

        <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 text-lg">
          Book Your Tour
        </button>

      </section>

    </div>
  );
}

export default Tours;