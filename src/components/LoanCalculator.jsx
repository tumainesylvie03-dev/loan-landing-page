import React, { useState } from 'react';

const LoanCalculator = () => {
  const [amount, setAmount] = useState(10000);
  const [months, setMonths] = useState(12);
  const [interest, setInterest] = useState(8.5);

  const monthlyPayment = (amount * (interest / 100 / 12) * Math.pow(1 + interest / 100 / 12, months)) / 
                        (Math.pow(1 + interest / 100 / 12, months) - 1);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Loan Calculator</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Loan Amount: ${amount.toLocaleString()}</label>
              <input 
                type="range" 
                min="1000" 
                max="100000" 
                step="1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Term: {months} months</label>
              <input 
                type="range" 
                min="3" 
                max="60" 
                value={months}
                onChange={(e) => setMonths(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Interest Rate: {interest}%</label>
              <input 
                type="range" 
                min="1" 
                max="20" 
                step="0.1"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full"
              />
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Monthly Payment</h3>
            <div className="text-4xl font-bold text-blue-600 mb-4">
              ${monthlyPayment.toFixed(2)}
            </div>
            <div className="space-y-2 text-gray-600">
              <p>Total Loan: ${amount.toLocaleString()}</p>
              <p>Total Interest: ${(monthlyPayment * months - amount).toFixed(2)}</p>
              <p>Total Payment: ${(monthlyPayment * months).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoanCalculator;