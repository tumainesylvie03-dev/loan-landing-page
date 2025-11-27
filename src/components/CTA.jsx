import React from 'react'

const CTA = () => {
  return (
    <section className="bg-gradient-to-br from-blue-500 to-purple-600 text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Transform Your Loan Management?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Join Pearl Capital, Capital Financial, and Heavenly Harvest in revolutionizing their lending operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition">
            Get Started Free
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition">
            Schedule Demo
          </button>
        </div>
        <p className="mt-6 text-blue-200">
          Contact us: info@full.rw | Visit: fullstack.rw
        </p>
      </div>
    </section>
  )
}

export default CTA