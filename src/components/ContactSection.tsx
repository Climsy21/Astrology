import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, User, MessageSquare, Send, CheckCircle, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const ContactSection = () => {
  const { currentLanguage } = useLanguage();
  const t = translations[currentLanguage];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear submit status when user starts typing again
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'dff7ca62-3e2c-408e-9e09-01b66fb0c257', // Replace with your Web3Forms access key
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          subject: `New Contact Form Submission from ${formData.name}`,
          from_name: 'Maa Sharda Jyotish Kendra',
          // Add custom fields
          botcheck: '', // Honeypot field for spam protection
        })
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
        // Auto-hide success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus('idle');
        }, 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Get in Touch Form Section */}
        <div className="text-center mb-20">

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-xl">
            {t.contact.getInTouch}
          </h2>
          
          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>

          {/* Enhanced Form */}
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 md:p-10 border border-white/20 shadow-2xl">
              <div className="space-y-6">
                {/* Name Field */}
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 z-10">
                    <User className={`w-5 h-5 transition-colors duration-300 ${
                      focusedField === 'name' ? 'text-amber-400' : 'text-white/40'
                    }`} />
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder={t.contact.name}
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-white/20 shadow-lg focus:outline-none focus:border-amber-500/50 focus:bg-white/15 text-white placeholder-white/50 transition-all duration-300 group-hover:border-white/30"
                    required
                  />
                </div>

                {/* Email and Phone Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 z-10">
                      <Mail className={`w-5 h-5 transition-colors duration-300 ${
                        focusedField === 'email' ? 'text-amber-400' : 'text-white/40'
                      }`} />
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder={t.contact.email}
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-white/20 shadow-lg focus:outline-none focus:border-amber-500/50 focus:bg-white/15 text-white placeholder-white/50 transition-all duration-300 group-hover:border-white/30"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 z-10">
                      <Phone className={`w-5 h-5 transition-colors duration-300 ${
                        focusedField === 'phone' ? 'text-amber-400' : 'text-white/40'
                      }`} />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder={t.contact.phone}
                      value={formData.phone}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-white/20 shadow-lg focus:outline-none focus:border-amber-500/50 focus:bg-white/15 text-white placeholder-white/50 transition-all duration-300 group-hover:border-white/30"
                      required
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div className="relative group">
                  <div className="absolute left-5 top-5 z-10">
                    <MessageSquare className={`w-5 h-5 transition-colors duration-300 ${
                      focusedField === 'message' ? 'text-amber-400' : 'text-white/40'
                    }`} />
                  </div>
                  <textarea
                    name="message"
                    placeholder={t.contact.message}
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-white/20 shadow-lg focus:outline-none focus:border-amber-500/50 focus:bg-white/15 text-white placeholder-white/50 resize-none transition-all duration-300 group-hover:border-white/30"
                    required
                  />
                </div>

                {/* Honeypot field for spam protection (hidden) */}
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`group relative w-full md:w-auto px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform overflow-hidden ${
                    isSubmitting
                      ? 'bg-gradient-to-r from-gray-500 to-gray-600 cursor-not-allowed'
                      : submitStatus === 'success'
                      ? 'bg-gradient-to-r from-green-500 to-green-600'
                      : submitStatus === 'error'
                      ? 'bg-gradient-to-r from-red-500 to-red-600'
                      : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 hover:scale-105 shadow-2xl hover:shadow-amber-500/50'
                  }`}
                >
                  {/* Button Background Shimmer Effect */}
                  {!isSubmitting && submitStatus === 'idle' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                  )}

                  <span className="relative flex items-center justify-center space-x-2 text-white">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : submitStatus === 'success' ? (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        <span>Message Sent!</span>
                      </>
                    ) : submitStatus === 'error' ? (
                      <>
                        <AlertCircle className="w-5 h-5" />
                        <span>Failed. Try Again</span>
                      </>
                    ) : (
                      <>
                        <span>{t.contact.send}</span>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                </button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="flex items-center space-x-3 bg-green-500/20 backdrop-blur-md border border-green-500/30 rounded-2xl p-4 animate-slideIn">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-white font-semibold">Thank you for reaching out!</p>
                      <p className="text-white/70 text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center space-x-3 bg-red-500/20 backdrop-blur-md border border-red-500/30 rounded-2xl p-4 animate-slideIn">
                    <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-white font-semibold">Oops! Something went wrong.</p>
                      <p className="text-white/70 text-sm">Please try again or contact us directly.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Form Footer */}
              <div className="mt-6 flex items-center justify-center space-x-2 text-white/50 text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span>Your information is secure and confidential</span>
              </div>
            </div>
          </form>
        </div>

        {/* Reach Out Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 drop-shadow-xl">
              {t.contact.reachOut}
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium">{t.contact.phone}</p>
                  <div className="space-y-1">
                    <a href="tel:+919074555184" className="text-white text-lg font-semibold drop-shadow-lg hover:text-amber-300 transition-colors block">
                      +91-907-455-5184
                    </a>
                    <a href="tel:+917974686140" className="text-white text-lg font-semibold drop-shadow-lg hover:text-amber-300 transition-colors block">
                      +91-797-468-6140
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium">{t.contact.email}</p>
                  <a href="mailto:Guru@maashardajyotish.com" className="text-white text-lg font-semibold drop-shadow-lg hover:text-amber-300 transition-colors">
                    Guru@maashardajyotish.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium">{t.contact.locations}</p>
                  <div className="space-y-2">
                    <p className="text-white text-lg font-semibold drop-shadow-lg">{t.contact.ujjain}</p>
                    <p className="text-white text-lg font-semibold drop-shadow-lg">{t.contact.delhi}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium">{t.contact.hours}</p>
                  <p className="text-white text-lg font-semibold drop-shadow-lg">{t.contact.mondayFriday}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-white/10 backdrop-blur-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58707.95787568!2d75.7849!3d23.1765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963033a0fcbf0b9%3A0x2c4b8b9b8b8b8b8b!2sUjjain%2C%20Madhya%20Pradesh%2C%20India!5e0!3m2!1sen!2sus!4v1635959592679!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ujjain Location Map"
              />
            </div>
            
            {/* Decorative glow around map */}
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-orange-600/20 rounded-3xl blur-xl -z-10"></div>
          </div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Cosmic background effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-amber-500/10 to-orange-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;