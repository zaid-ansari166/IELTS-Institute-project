import React from 'react';

const IELTSFeatures = () => {
  const ieltsFeatures = [
    {
      title: "Speaking Practice Sessions",
      description: "One-on-one sessions with native English speakers",
      details: [
        "Practice with certified IELTS examiners",
        "Detailed feedback on pronunciation and fluency",
        "Coherence and lexical resource training",
        "Real exam simulation practice"
      ],
      icon: "🎤"
    },
    {
      title: "Mock Tests",
      description: "Full-length practice tests under real exam conditions",
      details: [
        "Simulate actual IELTS exam environment",
        "Instant scoring and performance analysis",
        "Detailed feedback on all four modules",
        "Personalized improvement recommendations"
      ],
      icon: "📝"
    },
    {
      title: "AI Band Score Predictions",
      description: "Advanced AI-powered assessment and predictions",
      details: [
        "Accurate band score predictions",
        "Personalized study plans",
        "Progress tracking with detailed analytics",
        "Weakness identification and improvement tips"
      ],
      icon: "🤖"
    },
    {
      title: "Expert Instructors",
      description: "Learn from certified IELTS examiners",
      details: [
        "Certified IELTS examiners with proven track records",
        "98% student success rate",
        "Average 1.5 band score improvement",
        "Proven teaching methodologies"
      ],
      icon: "👨‍🏫"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            IELTS Preparation Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive IELTS preparation with all the features you need to achieve your target band score
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ieltsFeatures.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start mb-6">
                <div className="text-4xl mr-4">{feature.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                {feature.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary-600 to-accent-500 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your IELTS Journey?
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join our comprehensive IELTS preparation program and achieve your target band score with expert guidance and proven methods.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Enroll Now
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Free Trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IELTSFeatures;
