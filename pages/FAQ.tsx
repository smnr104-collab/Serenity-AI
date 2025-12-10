import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    question: "What kind of personalized exercises does SerenityAI offer?",
    answer: "SerenityAI offers a wide range of personalized exercises tailored to your emotional needs, including guided meditations for relaxation, mindfulness and sleep, mindfulness exercises like body scans and mindful walking, emotional regulation techniques such as cognitive restructuring, stress management activities including progressive muscle relaxation, gratitude and positive psychology exercises, breathing techniques, sleep hygiene tips, and physical wellness integration."
  },
  {
    question: "How does SerenityAI ensure the accuracy of its emotional analysis?",
    answer: "SerenityAI uses advanced Natural Language Processing (NLP) algorithms and multimodal data integration (text and voice inputs) to enhance the accuracy of emotional assessments. We also employ a user feedback loop, continuous learning through machine learning algorithms, and expert guidance from mental health professionals to refine and improve our emotional analysis over time."
  },
  {
    question: "How does SerenityAI protect my privacy and security?",
    answer: "We are committed to protecting your privacy. All data used for emotional analysis is anonymized and aggregated. We adhere to stringent data security protocols including advanced encryption. You have full control over your data, including what you share and how it's used, and you can delete your data at any time."
  },
  {
    question: "Can I connect with a licensed therapist through SerenityAI?",
    answer: "Yes, SerenityAI allows you to connect seamlessly with licensed therapists. Our AI can assist with scheduling appointments and conducting preliminary assessments to help you find the right professional support."
  },
  {
    question: "Is SerenityAI available 24/7?",
    answer: "Absolutely! Our AI-powered chatbot is available 24/7 to provide supportive conversations, motivational messages, and practical advice whenever you need it."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-center text-slate-900 mb-12">Frequently Asked Questions</h1>
        
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-all duration-300"
            >
              <button
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className={`font-semibold text-lg ${openIndex === index ? 'text-teal-700' : 'text-slate-800'}`}>
                  {item.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-teal-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              
              <div 
                className={`px-6 text-slate-600 transition-all duration-300 ease-in-out overflow-hidden leading-relaxed ${
                  openIndex === index ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
                }`}
              >
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};