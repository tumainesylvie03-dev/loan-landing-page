import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', loans: 45, revenue: 12000 },
  { month: 'Feb', loans: 52, revenue: 15000 },
  { month: 'Mar', loans: 48, revenue: 13000 },
  { month: 'Apr', loans: 60, revenue: 18000 },
  { month: 'May', loans: 55, revenue: 16000 },
  { month: 'Jun', loans: 70, revenue: 22000 },
];

const InteractiveDashboard = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Live Analytics</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4">Loan Growth</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={data}>
                <Line type="monotone" dataKey="loans" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4">Revenue</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data}>
                <Bar dataKey="revenue" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4">Portfolio</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={[{name: 'Active', value: 65}, {name: 'Pending', value: 20}, {name: 'Closed', value: 15}]} 
                     dataKey="value" nameKey="name" fill="#8b5cf6" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDashboard;