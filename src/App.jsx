import React from 'react';
import './App.css';

// --- Komponen Navbar ---
const Navbar = () => (
  <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-6">
    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer">
      CleanNet
    </div>
    
    <div className="hidden md:flex space-x-8 lg:space-x-10 text-sm font-medium text-gray-300">
      <a href="#" className="hover:text-white transition-colors">Home</a>
      <a href="#" className="hover:text-white transition-colors">Product</a>
      <a href="#" className="hover:text-white transition-colors">FAQ</a>
      <a href="#" className="hover:text-white transition-colors">Blog</a>
      <a href="#" className="hover:text-white transition-colors">About Us</a>
    </div>
    
    <div className="flex items-center space-x-3 md:space-x-4">
      <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
        Login
      </button>
      <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-4 md:px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105">
        Sign Up
      </button>
    </div>
  </nav>
);

// --- Komponen Hero ---
const Hero = () => (
  <main className="max-w-7xl mx-auto px-6 md:px-10 pt-2 md:pt-6 pb-20 md:pb-24">
    <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
      
      {/* Left Content */}
      <div className="flex-[2] flex flex-col justify-center space-y-8 md:space-y-10 text-center md:text-left">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-3xl lg:text-6xl font-extrabold tracking-tight leading-[1.2]">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Detect & Block <br />
              Online Gambling <br />
              Sites Using Artificial
            </span>
            <br />

            <span className="relative mt-4 md:mt-5 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Intelligence
              <svg 
                className="absolute -bottom-1 md:-bottom-2 left-0 w-full" 
                height="12" 
                viewBox="0 0 400 12" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path 
                  d="M3 9C80 3.5 200 3.5 397 9" 
                  stroke="url(#gradient-line)" 
                  strokeWidth="5" 
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>
        </div>

        <p className="text-white text-base md:text-xl max-w-2xl mx-auto md:mx-0 leading-relaxed font-medium">
          Block online gambling sites with AI technology. Automatic protection, intelligent detection, and maximum security.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6 pt-2">
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-10 py-4 rounded-full font-bold transition-all hover:scale-105 w-full sm:w-auto">
            Try free trial
          </button>
          
          <button className="flex items-center space-x-3 text-gray-300 hover:text-white transition-all group">
            <span className="w-12 h-12 border-2 border-gray-700 rounded-full flex items-center justify-center group-hover:border-purple-400 transition-all">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" className="ml-1">
                <path d="M0 0v14l12-7L0 0z"/>
              </svg>
            </span>
            <span className="font-bold">View Demo</span>
          </button>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-[1.5] relative flex justify-center items-center">
        <div className="relative z-20 w-full transform -rotate-2 hover:rotate-0 transition-all duration-500 ease-out">
          <div className="bg-transparent">
            <img 
              src="/home/hero.png" 
              alt="Dashboard Preview" 
              className="w-full h-auto rounded-xl object-cover drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  </main>
);

// --- Komponen PartnerItem ---
const PartnerItem = ({ image, name }) => (
  <div className="flex items-center space-x-3 cursor-default">
    <img 
      src={`/home/${image}`} 
      alt={name} 
      className="w-8 h-8 md:w-10 md:h-10 object-contain"
      onError={(e) => { e.target.style.display = 'none'; }}
    />
    <span className="font-bold text-gray-300 text-lg md:text-xl">{name}</span>
  </div>
);

// --- Komponen Partners ---
const Partners = () => (
  <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 border-t border-white/5">
    <h2 className="text-center text-2xl md:text-3xl font-bold mb-14 tracking-widest text-purple-500 uppercase">
      More than 10 tools use collabs
    </h2>
    
    <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
      <PartnerItem image="tensorflow.png" name="TensorFlow" />
      <PartnerItem image="cloudflare.png" name="Cloudflare" />
      <PartnerItem image="pfsense.png" name="pfSense" />
      <PartnerItem image="aws.png" name="AWS ML" />
      <PartnerItem image="postgresql.png" name="PostgreSQL" />
    </div>
  </section>
);

// --- Komponen Utama ---
export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0118] text-white font-sans selection:bg-purple-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full"></div>
      </div>

      <Navbar />
      <Hero />
      <Partners />
    </div>
  );
}