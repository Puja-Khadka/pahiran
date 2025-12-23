import React, { useState } from "react";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="container mx-auto py-16 px-4 md:px-0">
      <div className="max-w-3xl mx-auto bg-amber-100 p-8 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-center text-amber-900 mb-6">Contact Us</h1>
        <p className="text-center text-amber-700 mb-8">
          Have questions or suggestions? Fill out the form below and we’ll get back to you!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold text-amber-900">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Your Name"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-amber-900">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Your Email"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-amber-900">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-amber-900 text-white py-3 rounded hover:bg-amber-700 transition-colors duration-300 font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactUs;
