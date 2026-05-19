import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { services } from "./OurServices";

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const service = services.find((item) => item.id === id);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    duration: "",
    location: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!service) {
    return <div className="p-6 text-xl font-bold">Service not found</div>;
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.date || !form.duration) {
      setError("Please fill all required fields");
      return;
    }

    if (form.phone.length < 10) {
      setError("Enter valid phone number");
      return;
    }

    const newBooking = {
      id: Date.now(),
      serviceTitle: service.title,
      serviceImage: service.image,
      name: form.name,
      phone: form.phone,
      date: form.date,
      duration: form.duration,
      location: form.location,
      status: "Pending",
      createdAt: new Date().toLocaleString(),
    };

    const oldBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    localStorage.setItem(
      "bookings",
      JSON.stringify([newBooking, ...oldBookings])
    );

    setSuccess(true);
    setError("");

    setForm({
      name: "",
      phone: "",
      date: "",
      duration: "",
      location: "",
    });
  };

  const whatsappMessage = `Hi, I want to book ${service.title}`;
  const whatsappUrl = `https://wa.me/916374942976?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-black to-purple-900 px-4 sm:px-8 pb-10 pt-4">
      <button
        onClick={() => navigate("/our-services")}
        className="mb-6 rounded-full bg-white px-5 py-2 font-semibold text-black shadow hover:scale-105 transition"
      >
        ← Back to Our Services
      </button>

      <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative">
          <img
            src={service.image}
            alt={service.title}
            className="h-72 w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          <h2 className="absolute bottom-4 left-6 text-3xl font-bold text-white">
            {service.title}
          </h2>
        </div>

        <div className="p-6 sm:p-8">
          <p className="mb-3 text-sm font-semibold text-purple-700">
            Our Services / {service.title}
          </p>

          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            {service.title}
          </h1>

          <p className="mb-8 text-gray-600 leading-7">{service.details}</p>

          <h2 className="mb-4 text-2xl font-bold">Price Packages</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {service.prices.map((price, index) => (
              <div
                key={index}
                className="rounded-2xl border border-purple-200 bg-purple-50 p-5 text-center shadow-sm hover:scale-105 transition"
              >
                <p className="text-gray-500">{price.time}</p>
                <h3 className="text-2xl font-bold text-purple-800">
                  {price.price}
                </h3>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-gray-100 p-5 shadow-inner">
            <h3 className="mb-4 text-xl font-bold">Book This Show</h3>

            {error && (
              <div className="mb-4 rounded-xl bg-red-100 px-4 py-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-4 rounded-xl bg-green-100 px-4 py-3 text-sm font-semibold text-green-700">
                Booking submitted successfully!
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Your Name *"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Phone Number *"
              />

              <input
                name="date"
                value={form.date}
                onChange={handleChange}
                className="rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
                type="date"
              />

              <select
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
              >
                <option value="">Select Duration *</option>
                <option value="1 Hour">1 Hour</option>
                <option value="2 Hours">2 Hours</option>
                <option value="3 Hours">3 Hours</option>
              </select>
            </div>

            <textarea
              name="location"
              value={form.location}
              onChange={handleChange}
              rows="3"
              className="mt-4 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="Event location / extra details"
            />

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSubmit}
                className="rounded-full bg-black px-8 py-3 font-semibold text-white hover:bg-purple-800 transition"
              >
                Submit Booking
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-green-600 px-8 py-3 text-center font-semibold text-white hover:bg-green-700 transition"
              >
                Book via WhatsApp
              </a>

              <button
                onClick={() => navigate("/bookings")}
                className="rounded-full bg-purple-700 px-8 py-3 font-semibold text-white hover:bg-purple-900 transition"
              >
                View Bookings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetails;