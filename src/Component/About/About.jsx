import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="container mx-auto flex justify-center flex-col md:flex-row gap-10 items-center">

        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold mb-4 text-orange-700">About Pahiran</h2>
          <p className="text-gray-700 mb-4">
            Pahiran is an online platform showcasing Nepali traditional and modern clothing for men and women.
            Our mission is to preserve Nepali heritage while offering stylish clothing for everyday wear.
          </p>
          <p className="text-gray-700 mb-4">
            We offer a curated collection of traditional outfits like Daura Suruwal, Dhaka Topi, Haku Patasi,
            Chaubandi Cholo, as well as modern western attire. Each product is carefully selected to ensure
            authenticity and style.
          </p>
          <p className="text-gray-700 mb-6">
            Pahiran is developed with passion by [Your Name], a frontend developer dedicated to bringing Nepali
            fashion online. Explore our products and embrace the beauty of Nepali clothing!
          </p>
          <Link
            to="/products"
            className="inline-block bg-orange-700 text-white px-6 py-2 rounded hover:bg-orange-500 transition"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}

export default About;
