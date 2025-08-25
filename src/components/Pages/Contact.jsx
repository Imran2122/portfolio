import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-50 dark:bg-gray-900 py-16 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Get in Touch
        </h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300 text-lg">
          Have a project idea or want to work together? Fill the form below or
          connect with me on social media.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Left Side: Contact Info */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
            Contact Information
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            I usually reply within 24 hours.
          </p>
          <div>
            <p className="text-gray-800 dark:text-gray-200 font-medium">
              Email:imranhasanbd212@gmail.com
            </p>
            <a
              href="imranhasanbd212@gmail.com"
              className="text-teal-600 dark:text-teal-400 underline"
            >
             imranhasanbd212@gmail.com
            </a>
          </div>
          <div>
            <p className="text-gray-800 dark:text-gray-200 font-medium">
              Phone:
            </p>
            <a
              href="tel:+8801XXXXXXXXX"
              className="text-teal-600 dark:text-teal-400 underline"
            >
              +880 1793504645
            </a>
          </div>
          <div>
            <p className="text-gray-800 dark:text-gray-200 font-medium">
              Location:
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              Dhaka, Bangladesh (GMT+6)
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-4">
            <a
              href="https://github.com/Imran2122"
              target="_blank"
              className="hover:text-teal-600 dark:hover:text-teal-400"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourid"
              target="_blank"
              className="hover:text-teal-600 dark:hover:text-teal-400"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/yourid"
              target="_blank"
              className="hover:text-teal-600 dark:hover:text-teal-400"
            >
              Twitter
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <form
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Name
            </label>
            <input
              type="text"
              className="mt-1 w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              placeholder="Your Name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              type="email"
              className="mt-1 w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Message
            </label>
            <textarea
              rows="4"
              className="mt-1 w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
