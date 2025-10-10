import React from 'react';

const ContactUs = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#632ee3] to-[#9f62f2] px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Contact{' '}
          <span className="text-transparent bg-clip-text bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)]">
            NexaStore
          </span>
        </h2>
        <p className="text-center text-gray-500 mb-6">
          We'd love to hear from you! Please fill out the form below.
        </p>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="you@mail.com"
              className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)] text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Or email us directly at{' '}
          <a
            href="mailto:support@nexastore.com"
            className="text-purple-600 font-medium hover:underline"
          >
            support@nexastore.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default ContactUs;
