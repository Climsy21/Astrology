import React, { useEffect, useRef, useState } from 'react';
import { services } from '../data/servicesData';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { 
  ArrowRight, 
  Sparkles, 
  ChevronRight, 
  Check, 
  Clock, 
  TrendingUp,
  Star,
  Users,
  Award,
  Shield,
  Zap,
  Heart,
  MessageCircle,
  Calendar,
  ChevronDown,
  ChevronUp,
  ArrowLeft
} from 'lucide-react';

interface ServicesSectionProps {
  onNavigate?: (page: string) => void;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate }) => {
  const { currentLanguage } = useLanguage();
  const t = translations[currentLanguage];
  const sectionRef = useRef(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'process' | 'faq'>('overview');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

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

  // Reset when service changes and scroll to detail section
  useEffect(() => {
    if (selectedService && detailRef.current) {
      setActiveTab('overview');
      setOpenFaqIndex(null);
      
      // Smooth scroll to the detail section
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [selectedService]);

  const handleServiceClick = (service: any) => {
    setSelectedService(service);
    setIsVisible(false);
    setTimeout(() => setIsVisible(true), 100);
  };

  const handleBackToServices = () => {
    setSelectedService(null);
    setIsVisible(false);
    setTimeout(() => setIsVisible(true), 100);
    
    // Scroll back to services section
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const truncateDescription = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  // ==================== SERVICE DETAIL VIEW ====================
  if (selectedService) {
    const tabs = [
      { id: 'overview', label: 'Overview', icon: Sparkles },
    ];

    const testimonials = selectedService.testimonials?.[currentLanguage] || [];
    const benefits = selectedService.benefits?.[currentLanguage] || [];

    return (
      <section 
        id="service-detail"
        ref={detailRef}
        className="min-h-screen py-20 px-4 relative overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute top-20 left-10 w-96 h-96 bg-gradient-to-br ${selectedService.color} opacity-10 rounded-full blur-3xl animate-pulse`}></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          
          {/* Floating stars */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Back Button */}
          <button
            onClick={handleBackToServices}
            className={`group flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-all duration-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
            }`}
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Services</span>
          </button>

          {/* Hero Section */}
          <div className={`bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-12 border border-white/20 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className={`inline-flex w-20 h-20 bg-gradient-to-br ${selectedService.color} rounded-2xl items-center justify-center shadow-2xl mb-6`}>
                  <selectedService.icon className="w-10 h-10 text-white" />
                </div>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-xl">
                  {selectedService.title[currentLanguage]}
                </h1>
                
                <p className="text-base md:text-lg text-white/80 mb-6 leading-relaxed">
                  {selectedService.description[currentLanguage]}
                </p>

                {/* Meta Information */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {selectedService.duration && (
                    <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full">
                      <Clock className="w-4 h-4 text-amber-400" />
                      <span className="text-white/90 text-sm">{selectedService.duration[currentLanguage]}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="text-white/90 text-sm">{selectedService.sessionsCompleted || '1000+'} Sessions</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-white/90 text-sm">{selectedService.rating || '4.9'} Rating</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <Shield className="w-8 h-8 text-green-400 mb-3" />
                  <h3 className="text-2xl font-bold text-white mb-1">100%</h3>
                  <p className="text-white/60 text-sm">Confidential</p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <Award className="w-8 h-8 text-purple-400 mb-3" />
                  <h3 className="text-2xl font-bold text-white mb-1">Certified</h3>
                  <p className="text-white/60 text-sm">Expert</p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <Users className="w-8 h-8 text-blue-400 mb-3" />
                  <h3 className="text-2xl font-bold text-white mb-1">5000+</h3>
                  <p className="text-white/60 text-sm">Happy Clients</p>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <Heart className="w-8 h-8 text-pink-400 mb-3" />
                  <h3 className="text-2xl font-bold text-white mb-1">98%</h3>
                  <p className="text-white/60 text-sm">Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className={`flex flex-wrap gap-2 mb-8 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${selectedService.color} text-white shadow-lg`
                    : 'bg-white/10 text-white/70 hover:bg-white/15 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className={`transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* What You'll Get */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 flex items-center space-x-3">
                    <Sparkles className="w-6 md:w-8 h-6 md:h-8 text-amber-400" />
                    <span>What You'll Get</span>
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {benefits.map((benefit: string, index: number) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className={`flex-shrink-0 w-6 h-6 bg-gradient-to-br ${selectedService.color} rounded-full flex items-center justify-center mt-1`}>
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-white/80 text-sm md:text-base">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing */}
                {selectedService.price && (
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Investment</h2>
                    <div className="flex items-baseline space-x-2 mb-4">
                      <span className="text-4xl md:text-5xl font-bold text-white">{selectedService.price[currentLanguage]}</span>
                      {selectedService.duration && (
                        <span className="text-white/60">/ {selectedService.duration[currentLanguage]}</span>
                      )}
                    </div>
                    <p className="text-white/70 mb-6">
                      Invest in your future with professional astrological guidance
                    </p>
                    <button className={`bg-gradient-to-r ${selectedService.color} text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-2xl hover:scale-105 w-full md:w-auto`}>
                      Book This Service
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Testimonials */}
          {testimonials.length > 0 && (
            <div className={`mt-12 transition-all duration-1000 delay-800 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">What Clients Say</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((testimonial: any, index: number) => (
                  <div 
                    key={index}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                  >
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    
                    <p className="text-white/80 mb-4 italic text-sm md:text-base">"{testimonial.text}"</p>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                        <p className="text-white/60 text-xs">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  // ==================== SERVICES GRID VIEW ====================
  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="py-20 md:py-32 px-4 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-amber-500/10 to-orange-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-3/4 left-3/4 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Floating stars */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-xl">
            {t.services.title}
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto drop-shadow-lg leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title[currentLanguage]}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all duration-500 hover:-translate-y-2 shadow-xl hover:shadow-2xl cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`
              }}
              onClick={() => handleServiceClick(service)}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
              
              {/* Popular badge */}
              {service.featured && (
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-1 z-10">
                  <TrendingUp className="w-3 h-3" />
                  <span>Popular</span>
                </div>
              )}

              <div className="flex flex-col justify-between h-full relative z-10">
                <div>
                  {/* Icon and Title */}
                  <div className="flex flex-col items-center text-center mb-6">
                    <div className={`relative w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center shadow-2xl mb-4 transition-all duration-500 ${
                      hoveredIndex === index ? 'scale-110 rotate-6' : 'scale-100 rotate-0'
                    }`}>
                      <service.icon className="w-8 h-8 text-white" />
                      
                      {/* Icon glow effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-50 blur-xl rounded-2xl transition-opacity duration-500 ${
                        hoveredIndex === index ? 'opacity-75' : 'opacity-0'
                      }`}></div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white drop-shadow-lg mb-2 group-hover:text-amber-300 transition-colors">
                      {service.title[currentLanguage]}
                    </h3>
                  </div>
                  
                  {/* Description */}
                  <p className="text-white/80 leading-relaxed mb-6 text-sm">
                    {truncateDescription(service.description[currentLanguage])}
                  </p>

                  {/* Key Features Preview */}
                  {service.keyFeatures && (
                    <div className="space-y-2 mb-6">
                      {service.keyFeatures[currentLanguage].slice(0, 3).map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-start space-x-2 text-white/70 text-xs">
                          <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Price and Duration */}
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
                    {service.price && (
                      <div className="text-white">
                        <span className="text-2xl font-bold">{service.price[currentLanguage]}</span>
                        {service.duration && (
                          <span className="text-xs text-white/60 ml-1">/ {service.duration[currentLanguage]}</span>
                        )}
                      </div>
                    )}
                    
                    {service.duration && !service.price && (
                      <div className="flex items-center space-x-1.5 text-white/70 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration[currentLanguage]}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* CTA Button */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleServiceClick(service);
                  }}
                  className={`w-full bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 group/btn relative overflow-hidden`}
                >
                  <span className="relative z-10">{t.services.learnMore}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 relative z-10 ${
                    hoveredIndex === index ? 'translate-x-1' : 'translate-x-0'
                  }`} />
                  
                  {/* Button hover effect */}
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                </button>
              </div>

              {/* Decorative corner accent */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 rounded-bl-full transition-opacity duration-500`}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Styles */}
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
        
        .delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;