import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  const { dark } = useTheme();

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("🎉 Thank you! Your message has been sent.");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen transition-all duration-300 py-20 ${
          dark
            ? "bg-gray-900 text-white"
            : "bg-gradient-to-br from-gray-50 to-blue-50 text-gray-900"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-14">
            <h1 className="text-5xl font-bold">
              Contact <span className="text-blue-600">TechVerse</span>
            </h1>

            <p
              className={`mt-4 text-lg ${
                dark ? "text-gray-300" : "text-gray-600"
              }`}
            >
              We'd love to hear from you. Feel free to reach out anytime.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Contact Information */}
            <div
              className={`rounded-3xl shadow-xl p-10 ${
                dark ? "bg-gray-800" : "bg-white"
              }`}
            >
              <h2 className="text-3xl font-bold mb-8">
                Get in Touch
              </h2>

              <div className="space-y-7 text-lg">

                <div>
                  <h3 className="font-semibold text-blue-600">
                    📧 Email
                  </h3>
                  <p className="mt-1">techverse@gmail.com</p>
                </div>

                <div>
                  <h3 className="font-semibold text-blue-600">
                    📞 Phone
                  </h3>
                  <p className="mt-1">+91 9876543210</p>
                </div>

                <div>
                  <h3 className="font-semibold text-blue-600">
                    📍 Address
                  </h3>
                  <p className="mt-1">
                    Bhopal, Madhya Pradesh, India
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-blue-600">
                    🌐 Website
                  </h3>
                  <p className="mt-1">www.techverse.com</p>
                </div>

              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className={`rounded-3xl shadow-xl p-10 ${
                dark ? "bg-gray-800" : "bg-white"
              }`}
            >
              <h2 className="text-3xl font-bold mb-8">
                Send a Message
              </h2>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className={`w-full p-4 rounded-xl border mb-5 outline-none focus:ring-2 focus:ring-blue-500 ${
                  dark
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300"
                }`}
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className={`w-full p-4 rounded-xl border mb-5 outline-none focus:ring-2 focus:ring-blue-500 ${
                  dark
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300"
                }`}
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                className={`w-full p-4 rounded-xl border mb-5 outline-none focus:ring-2 focus:ring-blue-500 ${
                  dark
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300"
                }`}
              />

              <textarea
                rows={6}
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
                className={`w-full p-4 rounded-xl border mb-6 outline-none resize-none focus:ring-2 focus:ring-blue-500 ${
                  dark
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300"
                }`}
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold transition duration-300"
              >
                Send Message 🚀
              </button>
            </form>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;