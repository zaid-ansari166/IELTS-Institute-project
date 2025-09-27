import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-primary-50 to-accent-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Master IELTS with
              <span className="text-primary-600 block">Expert Guidance</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of successful students who achieved their dream IELTS scores 
              with our comprehensive preparation program. Get speaking practice with native speakers, 
              take mock tests under real exam conditions, receive AI-powered band score predictions, 
              and learn from certified IELTS examiners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn-primary text-lg px-8 py-4">
                Start Your Journey
              </button>
              <button className="btn-secondary text-lg px-8 py-4">
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">5000+</div>
                <div className="text-sm text-gray-600">Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">4.9</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl p-8 text-center">
                <div className="w-24 h-24 bg-primary-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">IELTS Preparation</h3>
                <p className="text-gray-600 mb-6">
                  Comprehensive training for all four modules: Listening, Reading, Writing, and Speaking
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-semibold text-primary-600">Listening</div>
                    <div className="text-gray-600">9.0 Band</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-semibold text-primary-600">Reading</div>
                    <div className="text-gray-600">9.0 Band</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-semibold text-primary-600">Writing</div>
                    <div className="text-gray-600">9.0 Band</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-semibold text-primary-600">Speaking</div>
                    <div className="text-gray-600">9.0 Band</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent-500 rounded-full animate-bounce"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

