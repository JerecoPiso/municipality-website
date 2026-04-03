'use client';
import Image from "next/image";
export default function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 text-white py-20 md:py-32 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fadeIn">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight animate-slideInLeft" style={{ animationDelay: '0.1s' }}>
              Welcome to Our Municipality
            </h1>
            <p className="text-lg md:text-xl mb-4 opacity-90 animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
              Building a better future together. Discover our latest announcements, projects, and services designed to serve our community.
            </p>
            <p className="text-base md:text-lg mb-8 opacity-80 animate-slideInLeft" style={{ animationDelay: '0.3s' }}>
              Stay informed about municipal initiatives, community events, and public services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105 animate-scaleUp" style={{ animationDelay: '0.4s' }}>
                Get Started
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-bold transition-all animate-scaleUp" style={{ animationDelay: '0.5s' }}>
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="animate-slideInRight hidden md:block" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl transform rotate-3 opacity-20 animate-pulse-gentle"></div>
              {/* <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop"
                alt="Municipality"
                className="relative rounded-2xl shadow-2xl w-full object-cover animate-glow"
              /> */}
               <Image src="/municipality.jpg" alt="eal"  width={500}  className="relative rounded-2xl shadow-2xl w-full object-cover animate-glow"
                    height={500} />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-white border-opacity-20">
          {[
            { number: '50K+', label: 'Residents' },
            { number: '25+', label: 'Projects' },
            { number: '100+', label: 'Services' },
            { number: '2024', label: 'Founded' }
          ].map((stat, index) => (
            <div key={index} className="text-center animate-scaleUp" style={{ animationDelay: `${0.6 + index * 0.1}s` }}>
              <div className="text-2xl md:text-3xl font-bold mb-2 animate-bounce-gentle">{stat.number}</div>
              <div className="text-sm md:text-base opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
