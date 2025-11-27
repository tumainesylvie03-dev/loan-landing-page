import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(1); // Most popular as default
  const [loanAmount, setLoanAmount] = useState(10000);
  const [loanTerm, setLoanTerm] = useState(12);

  const loanPlans = [
    {
      id: 0,
      name: 'Personal Loan',
      interestRate: 8.5,
      maxAmount: 50000,
      duration: '3-36 months',
      features: ['Instant Approval', 'No Collateral', 'Flexible Repayment', '24/7 Support'],
      popular: false,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 1,
      name: 'Business Loan',
      interestRate: 6.9,
      maxAmount: 500000,
      duration: '6-60 months',
      features: ['Quick Disbursement', 'Business Advisory', 'Tax Benefits', 'Dedicated Manager'],
      popular: true,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 2,
      name: 'Emergency Loan',
      interestRate: 12.0,
      maxAmount: 25000,
      duration: '1-12 months',
      features: ['Same Day Transfer', 'Minimal Docs', 'No Prepayment', 'Medical Coverage'],
      popular: false,
      color: 'from-orange-500 to-red-500'
    }
  ];

  // Loan Calculator
  const calculateMonthlyPayment = () => {
    const monthlyRate = loanPlans[selectedPlan].interestRate / 100 / 12;
    const payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerm)) / 
                   (Math.pow(1 + monthlyRate, loanTerm) - 1);
    return payment.toFixed(2);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Flexible <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Loan Plans</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect loan option for your needs with competitive rates and flexible terms
          </p>
        </motion.div>

        {/* Loan Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-200"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Loan Calculator</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loan Amount: ${loanAmount.toLocaleString()}
              </label>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>$1K</span>
                <span>$100K</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Term: {loanTerm} months
              </label>
              <input
                type="range"
                min="3"
                max="60"
                value={loanTerm}
                onChange={(e) => setLoanTerm(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>3M</span>
                <span>60M</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 text-white text-center">
              <div className="text-sm opacity-90">Monthly Payment</div>
              <div className="text-3xl font-bold mt-2">${calculateMonthlyPayment()}</div>
              <div className="text-xs opacity-80 mt-1">for {loanTerm} months</div>
            </div>
          </div>
        </motion.div>

        {/* Loan Plans */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {loanPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 ${
                selectedPlan === plan.id ? 'border-blue-500 shadow-xl' : 'border-gray-200'
              } ${plan.popular ? 'ring-2 ring-green-500 transform scale-105' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    🏆 Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className={`text-4xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                    {plan.interestRate}%
                  </div>
                  <div className="text-sm text-gray-500 mt-1">Interest Rate</div>
                </div>

                {/* Plan Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Max Amount</span>
                    <span className="font-semibold">${plan.maxAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-semibold">{plan.duration}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-500'
                  }`}
                >
                  Apply Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;