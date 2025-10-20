import React, { useEffect, useRef, useState } from 'react';
import { Facebook, Instagram, Youtube, Sparkles, Users, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const ConnectSection = () => {
  const { currentLanguage } = useLanguage();
  const t = translations[currentLanguage];
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://www.facebook.com/gopalsharma.gopalsharma.583',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700',
      bgGlow: 'group-hover:shadow-blue-500/50',
      followers: '5K+',
      description: 'Daily insights & updates'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://www.instagram.com/ritualsbyguru?igsh=dGR1Y3BuaDU4NDU1',
      color: 'from-pink-500 to-purple-600',
      hoverColor: 'hover:from-pink-600 hover:to-purple-700',
      bgGlow: 'group-hover:shadow-pink-500/50',
      followers: '10K+',
      description: 'Rituals & ceremonies'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/@astrogopalkrishn.sharma.ujjain?si=ZUFSZJvgzKQniJwn',
      color: 'from-red-500 to-red-600',
      hoverColor: 'hover:from-red-600 hover:to-red-700',
      bgGlow: 'group-hover:shadow-red-500/50',
      followers: '15K+',
      description: 'Video consultations'
    }
  ];

  return (
    <section 
      id="connect"
      ref={sectionRef}
      className="py-20 md:py-32 px-4 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-red-600/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-amber-500/5 to-orange-600/5 rounded-full blur-3xl"></div>
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent"></div>
        
        {/* Floating Stars */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">

        {/* Main Title */}
        <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-xl transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {t.connect.title}
        </h2>

        {/* Subtitle */}
        <p className={`text-lg md:text-xl text-white/70 mb-16 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Follow us on social media for daily horoscopes, spiritual guidance, and cosmic insights
        </p>
        
        {/* Social Media Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mb-12">
          {socialLinks.map((social, index) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative transition-all duration-1000 delay-${(index + 4) * 100} ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              aria-label={`Follow on ${social.name}`}
            >
              {/* Card Container */}
              <div className={`relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 transition-all duration-500 hover:-translate-y-3 hover:bg-white/15 hover:border-white/30 shadow-xl ${social.bgGlow} hover:shadow-2xl overflow-hidden`}>
                
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${social.color} rounded-2xl shadow-2xl flex items-center justify-center text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                    <social.icon className="w-10 h-10" />
                    
                    {/* Icon Glow Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-50 blur-xl rounded-2xl transition-opacity duration-500 ${
                      hoveredIndex === index ? 'opacity-75' : 'opacity-0'
                    }`}></div>
                  </div>
                  
                  {/* Floating Indicator */}
                  <div className={`absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-white shadow-lg transition-all duration-500 ${
                    hoveredIndex === index ? 'scale-110 animate-pulse' : 'scale-100'
                  }`}></div>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {social.name}
                  </h3>
                  
                  <p className="text-white/60 text-sm mb-4">
                    {social.description}
                  </p>
                </div>

                {/* Hover Effect Arrow */}
                <div className={`absolute bottom-4 right-4 transition-all duration-300 ${
                  hoveredIndex === index ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
                }`}>
                  <div className={`w-8 h-8 bg-gradient-to-br ${social.color} rounded-full flex items-center justify-center`}>
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-20 rounded-bl-full transition-opacity duration-500`}></div>
              </div>
            </a>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`mt-16 transition-all duration-1000 delay-900 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-white/70 mb-6 text-lg">
            Join our growing community and never miss an update
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/90 text-sm">We're active now!</span>
            </div>
            <div className="flex items-center space-x-2 text-white/60 text-sm">
              <span>⚡</span>
              <span>Quick responses to messages</span>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        
        .delay-700 {
          animation-delay: 700ms;
        }
      `}</style>
    </section>
  );
};

export default ConnectSection;