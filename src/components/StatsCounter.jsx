import React, { useState, useEffect } from 'react';

const StatsCounter = () => {
  const [stats, setStats] = useState({
    loans: 0,
    customers: 0,
    revenue: 0,
    satisfaction: 0
  });

  useEffect(() => {
    const targets = { loans: 2847, customers: 15200, revenue: 48.2, satisfaction: 98.3 };
    const duration = 2000;
    const steps = 60;
    
    Object.keys(targets).forEach(stat => {
      let current = 0;
      const increment = targets[stat] / steps;
      const timer = setInterval(() => {
        current += increment;
        if (current >= targets[stat]) {
          current = targets[stat];
          clearInterval(timer);
        }
        setStats(prev => ({ ...prev, [stat]: Math.floor(current) }));
      }, duration / steps);
    });
  }, []);

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold">{stats.loans.toLocaleString()}+</div>
            <div className="text-blue-200">Active Loans</div>
          </div>
          <div>
            <div className="text-4xl font-bold">{stats.customers.toLocaleString()}+</div>
            <div className="text-blue-200">Happy Customers</div>
          </div>
          <div>
            <div className="text-4xl font-bold">${stats.revenue}M+</div>
            <div className="text-blue-200">Portfolio Value</div>
          </div>
          <div>
            <div className="text-4xl font-bold">{stats.satisfaction}%</div>
            <div className="text-blue-200">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;