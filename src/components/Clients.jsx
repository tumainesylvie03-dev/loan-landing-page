import React from 'react'

const Clients = () => {
  const clients = [
    { name: 'Pearl Capital', logo: '💎' },
    { name: 'Capital Financial', logo: '🏦' },
    { name: 'Heavenly Harvest', logo: '🌾' },
  ]

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-600">Trusted by Leading Financial Institutions</h2>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {clients.map((client, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="text-4xl mb-2">{client.logo}</div>
              <div className="text-lg font-semibold text-gray-700">{client.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Clients