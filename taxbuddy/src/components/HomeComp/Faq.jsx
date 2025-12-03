import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { assets } from '../../assets/assets';
import { div } from 'framer-motion/client';

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is the current company income tax rate in Nigeria?",
      answer: "Simply input your income details in our tax calculator, and we'll automatically apply the appropriate FIRS tax bands and rates."
    },
    {
      question: "How often do I need to file VAT returns?",
      answer: "You'll need your TIN (Tax Identification Number), income statements, expense receipts, and any deduction proofs."
    },
    {
      question: "What are the penalties for late tax filing in Nigeria?",
      answer: "Tax deadlines vary by tax type. We provide automatic reminders for all important dates including VAT, PAYE, and Company Income Tax."
    },
    {
      question: "Can I claim tax deductions for business expenses?",
      answer: "Currently, we help you calculate and prepare your taxes. You'll need to submit through the official FIRS portal, but we're working on direct integration."
    },
    {
      question: "What is Withholding Tax (WHT) and when does it apply?",
      answer: "Yes! We have certified tax consultants available for one-on-one sessions to help with complex tax situations."
    },
    {
      question: "Do I need a Tax Identification Number (TIN)?",
      answer: "Yes! We have certified tax consultants available for one-on-one sessions to help with complex tax situations."
    },
    {
      question: "What is the Education Tax and who pays it?",
      answer: "Yes! We have certified tax consultants available for one-on-one sessions to help with complex tax situations."
    },
    {
      question: "How does PAYE work for employees?",
      answer: "Yes! We have certified tax consultants available for one-on-one sessions to help with complex tax situations."
    },
    {
      question: "What tax incentives are available for business in Nigeria?",
      answer: "Yes! We have certified tax consultants available for one-on-one sessions to help with complex tax situations."
    },
    {
      question: "How can i check my compliance status?",
      answer: "Yes! We have certified tax consultants available for one-on-one sessions to help with complex tax situations."
    },
  ];

  return (
    <div className='bg-white pt-8'>
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <h2 className="text-center mb-4 mx-auto">Frequently Asked Questions</h2>
      <h3 className="text-gray-500 text-center font-light md:font-medium mb-12">Get answers to common questions about buisness taxes in Nigeria</h3>
      
      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <motion.div 
            key={index}
            initial={false}
            className="rounded-xl overflow-hidden shadow"
          >
            <motion.button
              className="w-full p-4 text-left flex justify-between items-center bg-[#F9FAFB]"
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="font-semibold text-lg pr-4">{faq.question}</span>
              <motion.span
                animate={{ rotate: activeIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-[18px] text-gray-500"
              >
                <img src={assets.dropDownIcon} alt="" />
              </motion.span>
            </motion.button>
            
            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-2 bg-white">
                    <p className="text-gray-600 leading-relaxed text-left">{faq.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      
      {/* Additional help */}
      <div className="mt-12 p-6 bg-blue-50 rounded-xl text-center border-2 border-primary mb-4">
        <h2 className='mx-auto mb-4'>Still Have Questions?</h2>
        <p className='font-medium md:text-[18px] text-[#4a5565]'>Our tax experts are ready to provide personalized answers to your specific situayion.</p>
        <button className="bg-primary font-medium text-white px-6 py-3 rounded-lg mt-6">
          Contact Out Tax Expert Now 🔥
        </button>
      </div>
    </div>
    </div>
  );
};

export default Faq;