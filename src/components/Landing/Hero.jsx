import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Decorative Circles */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-black rounded-full opacity-5"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-black rounded-full opacity-10"></div>
      <div className="absolute bottom-20 left-1/2 w-16 h-16 bg-black rounded-full opacity-20"></div>
      
      <div className="container-custom relative z-10">
        <div className="py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-black leading-tight">
                  Streamline Your
                  <span className="block text-gray-600">Ticket Management</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-lg">
                  A modern, intuitive platform to manage tickets efficiently. 
                  Built with React, Vue.js, and Twig for maximum flexibility.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth/signup" className="btn-primary inline-flex items-center justify-center">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/auth/login" className="btn-secondary inline-flex items-center justify-center">
                  Login
                </Link>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Easy to Use</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700">Team Collaboration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Zap className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                  <span className="text-gray-700">Fast & Reliable</span>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">Recent Tickets</h3>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Website Performance</p>
                        <p className="text-xs text-gray-500">Open • High Priority</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Mobile App Bug</p>
                        <p className="text-xs text-gray-500">In Progress • Medium</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">Database Issue</p>
                        <p className="text-xs text-gray-500">Closed • High Priority</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-black rounded-lg rotate-12"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Wavy Background */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg 
          viewBox="0 0 1440 120" 
          className="w-full h-20 fill-white"
          preserveAspectRatio="none"
        >
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
