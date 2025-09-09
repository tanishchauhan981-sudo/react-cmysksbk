import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-orange-600 text-white py-6 shadow-md">
        <h1 className="text-3xl font-bold text-center">Shyam Store</h1>
        <p className="text-center text-lg">Daily Needs & Pooja Samagri</p>
      </header>

      {/* About */}
      <section className="max-w-4xl mx-auto py-10 px-4">
        <h2 className="text-2xl font-semibold mb-4 text-center">About Us</h2>
        <p className="text-center text-lg">
          Shyam Store provides all daily household essentials along with
          authentic hawan samagri and pooja items. Your one-stop shop for
          quality and trust.
        </p>
      </section>

      {/* Products */}
      <section className="bg-white py-10 px-4">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Our Products
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              name: 'Agarbatti',
              img: 'https://via.placeholder.com/200?text=Agarbatti',
            },
            { name: 'Ghee', img: 'https://via.placeholder.com/200?text=Ghee' },
            {
              name: 'Camphor',
              img: 'https://via.placeholder.com/200?text=Camphor',
            },
            {
              name: 'Dhoop',
              img: 'https://via.placeholder.com/200?text=Dhoop',
            },
            {
              name: 'Samagri Pack',
              img: 'https://via.placeholder.com/200?text=Samagri+Pack',
            },
            { name: 'Rice', img: 'https://via.placeholder.com/200?text=Rice' },
            {
              name: 'Flour',
              img: 'https://via.placeholder.com/200?text=Flour',
            },
            { name: 'Oil', img: 'https://via.placeholder.com/200?text=Oil' },
            { name: 'Soap', img: 'https://via.placeholder.com/200?text=Soap' },
          ].map((item, index) => (
            <div
              key={index}
              className="border rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-3 text-center font-medium">{item.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 px-4 bg-gray-100">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          What Our Customers Say
        </h2>
        <div className="max-w-3xl mx-auto grid gap-6 md:grid-cols-2">
          <div className="p-4 bg-white shadow rounded-lg">
            <p>
              "Best shop for all pooja items and household needs. Very
              reliable!"
            </p>
            <span className="block mt-2 font-semibold">– Ramesh Kumar</span>
          </div>
          <div className="p-4 bg-white shadow rounded-lg">
            <p>
              "Affordable prices and everything available in one place. Highly
              recommend."
            </p>
            <span className="block mt-2 font-semibold">– Sunita Sharma</span>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-10 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
        <p className="mb-2">
          📞 Phone:{' '}
          <a href="tel:+919876543210" className="text-orange-600 font-bold">
            +91 98765 43210
          </a>
        </p>
        <p className="mb-6">
          📧 Email:{' '}
          <a href="mailto:shyamstore@email.com" className="text-orange-600">
            shyamstore@email.com
          </a>
        </p>
        <a
          href="tel:+919876543210"
          className="bg-orange-600 text-white px-6 py-3 rounded-full font-bold shadow hover:bg-orange-700"
        >
          📞 Call Now
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-orange-600 text-white text-center py-4">
        © {new Date().getFullYear()} Shyam Store. All rights reserved.
      </footer>
    </div>
  );
}
{
  /* Contact */
}
<section className="py-10 px-4 text-center">
  <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
  <p className="mb-2">
    📞 Phone:{' '}
    <a href="tel:+919876543210" className="text-orange-600 font-bold">
      +91 98765 43210
    </a>
  </p>
  <p className="mb-6">
    📧 Email:{' '}
    <a href="mailto:shyamstore@email.com" className="text-orange-600">
      shyamstore@email.com
    </a>
  </p>

  {/* Transport Notice */}
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 max-w-xl mx-auto">
    🚫 Currently, <b>no transport or delivery facility</b> is available. Please
    visit Shyam Store directly to purchase items.
  </div>

  <a
    href="tel:+919876543210"
    className="bg-orange-600 text-white px-6 py-3 rounded-full font-bold shadow hover:bg-orange-700"
  >
    📞 Call Now
  </a>
</section>;
