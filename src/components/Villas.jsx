import ServiceTabs from "../components/ServiceTabs";

function Villas() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <div className="h-[320px] bg-[url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6')] bg-cover bg-center flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold">Villas & Homestays</h1>
          <p className="mt-2 text-lg">Book your perfect luxury stay</p>
        </div>
      </div>

      {/* SERVICE TABS */}
      <ServiceTabs />

      {/* SEARCH BOX */}
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6 -mt-10 relative z-20">

        <div className="grid md:grid-cols-4 gap-4">

          <input
            type="text"
            placeholder="City or Location"
            className="border p-3 rounded-lg"
          />

          <input
            type="date"
            className="border p-3 rounded-lg"
          />

          <input
            type="date"
            className="border p-3 rounded-lg"
          />

          <button className="bg-blue-600 text-white rounded-lg font-semibold">
            Search
          </button>

        </div>
      </div>

      {/* POPULAR VILLAS */}
      <div className="max-w-6xl mx-auto mt-12 px-4">

        <h2 className="text-2xl font-bold mb-6">Popular Villas</h2>

        <div className="grid md:grid-cols-3 gap-6">

          {/* CARD */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition">

            <img
              src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914"
              className="rounded-t-xl h-48 w-full object-cover"
            />

            <div className="p-4">

              <h3 className="font-semibold text-lg">
                Luxury Beach Villa
              </h3>

              <p className="text-gray-500 text-sm">
                Goa, India
              </p>

              <div className="flex justify-between items-center mt-3">

                <span className="text-blue-600 font-bold">
                  ₹6,500 / night
                </span>

                <button className="bg-blue-600 text-white px-4 py-1 rounded">
                  View
                </button>

              </div>

            </div>
          </div>

          {/* CARD 2 */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition">

            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              className="rounded-t-xl h-48 w-full object-cover"
            />

            <div className="p-4">

              <h3 className="font-semibold text-lg">
                Mountain View Villa
              </h3>

              <p className="text-gray-500 text-sm">
                Manali, India
              </p>

              <div className="flex justify-between mt-3">

                <span className="text-blue-600 font-bold">
                  ₹4,800 / night
                </span>

                <button className="bg-blue-600 text-white px-4 py-1 rounded">
                  View
                </button>

              </div>

            </div>
          </div>

          {/* CARD 3 */}
          <div className="bg-white rounded-xl shadow hover:shadow-lg transition">

            <img
              src="https://images.unsplash.com/photo-1599423300746-b62533397364"
              className="rounded-t-xl h-48 w-full object-cover"
            />

            <div className="p-4">

              <h3 className="font-semibold text-lg">
                Private Pool Villa
              </h3>

              <p className="text-gray-500 text-sm">
                Udaipur, India
              </p>

              <div className="flex justify-between mt-3">

                <span className="text-blue-600 font-bold">
                  ₹7,200 / night
                </span>

                <button className="bg-blue-600 text-white px-4 py-1 rounded">
                  View
                </button>

              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Villas;