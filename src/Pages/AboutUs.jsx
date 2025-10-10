import React from 'react';
import { Link } from 'react-router';

const AboutUs = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#632ee3] to-[#9f62f2] px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-3xl w-full">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          About{' '}
          <span className="text-transparent bg-clip-text bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)]">
            NexaStore
          </span>
        </h2>

        <p className="text-center text-gray-600 mb-8">
          Welcome to{' '}
          <span className="font-semibold text-purple-600">NexaStore</span> —
          your trusted destination for innovative apps and digital experiences.
        </p>
        <div className="mt-10 text-center">
          <Link
            to="/contactus"
            className="inline-block mt-4 bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)100%)] text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
