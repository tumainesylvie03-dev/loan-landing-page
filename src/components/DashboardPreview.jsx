import React from 'react'

const DashboardPreview = () => {
  const stats = [
    { label: 'Active Loans', value: '2,847' },
    { label: 'Total Portfolio', value: '$48.2M' },
    { label: 'Recovery Rate', value: '98.3%' },
    { label: 'Customer Satisfaction', value: '4.8/5.0' }
  ]

  return (
    <section id="dashboard" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Interactive Dashboard
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get real-time insights into your loan portfolio with our intuitive dashboard
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg p-6 text-center shadow-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex space-x-2 mb-6">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 bg-gray-100 rounded-xl p-6">
              <div className="space-y-4">
                <div className="font-semibold text-gray-700">📊 Dashboard</div>
                <div className="font-semibold text-gray-700">👥 Customers</div>
                <div className="font-semibold text-gray-700">💼 Loans</div>
                <div className="font-semibold text-gray-700">💰 Payments</div>
                <div className="font-semibold text-gray-700">📈 Reports</div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600">Pending Approvals</div>
                  <div className="text-2xl font-bold text-gray-900">24</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600">Due Today</div>
                  <div className="text-2xl font-bold text-gray-900">$12,450</div>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg p-8 text-center text-gray-500">
                [Loan Performance Chart Area]
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DashboardPreview