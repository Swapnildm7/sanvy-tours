import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Check,
  Shield,
  Clock,
  Award,
  Users,
  DollarSign,
  ArrowRight,
  Star,
} from "lucide-react";



// Curved Section Separator
const SectionSeparator = ({ className = "" }) => (
  <div className={`absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none ${className}`}>
    <svg 
      className="relative block w-full h-16 sm:h-24 md:h-32 text-slate-50" 
      data-name="Layer 1" 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 1200 120" 
      preserveAspectRatio="none"
    >
      <path 
        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
        fill="currentColor"
        transform="rotate(180 600 60)"
      ></path>
    </svg>
  </div>
);

// Progressive Video Component - Optimized
const ProgressiveVideo = ({ src, className }) => {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.preload = "metadata";
    const handleCanPlay = () => setIsLoaded(true);
    video.addEventListener("canplay", handleCanPlay);

    return () => video.removeEventListener("canplay", handleCanPlay);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50" />
      )}
      <video
        ref={videoRef}
        className={`${className} transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
};

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Benefits", href: "#benefits" },
    { name: "Fleet", href: "#fleet" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm py-2"
            : "bg-gradient-to-b from-black/20 to-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <a href="#home" className="flex items-center gap-3 group">
              <img
                src="/sanvy_logo.png"
                alt="Sanvy Tours & Travels Logo"
                className="w-12 h-12 object-contain drop-shadow-md transition-transform group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <span className={`font-display font-bold text-xl tracking-wide ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                Sanvy <span className="font-light">Tours</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`${
                    scrolled ? "text-slate-600 hover:text-slate-900" : "text-white/90 hover:text-white"
                  } transition-colors text-sm font-medium tracking-wide uppercase hover:underline decoration-1 underline-offset-4`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+918237835505"
                className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
                  scrolled 
                    ? "bg-slate-900 text-white hover:bg-slate-800" 
                    : "bg-white text-slate-900 hover:bg-slate-100"
                }`}
              >
                BOOK NOW
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 relative z-[60] transition-colors ${
                scrolled || isOpen ? "text-slate-900" : "text-white"
              }`}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={24} className="text-slate-900" /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Full Screen */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[55] md:hidden bg-white/95 backdrop-blur-xl"
        >
          <div className="flex flex-col items-center justify-center h-full px-8 space-y-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-4xl font-display font-bold text-slate-900 hover:text-blue-900 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="tel:+918237835505"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 }}
              className="mt-8 bg-slate-900 text-white px-12 py-4 rounded-full font-bold text-lg shadow-xl"
            >
              BOOK NOW
            </motion.a>
          </div>
        </motion.div>
      )}
    </>
  );
};

// Hero Section Component
const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900"
    >
      {/* Video Background */}
      <div className="absolute inset-0">
        <ProgressiveVideo
          src="/hero_video.mp4"
          className="w-full h-full object-cover opacity-100" // Increased visibility
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-slate-950/90"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-900"></div>
      </div>

      {/* Hero Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
      >
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md px-6 py-2 rounded-full mb-8 border border-white/10 shadow-lg"
        >
          <Star className="w-4 h-4 text-blue-200 fill-blue-200" />
          <span className="text-blue-100 font-medium text-xs tracking-[0.2em] uppercase">
            Premium Chauffeur Service
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-medium mb-8 leading-tight px-4"
        >
          <span className="text-white drop-shadow-2xl">Experience Luxury</span>
          <br />
          <span className="text-blue-100 font-light italic">
            On Every Journey
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed px-4"
        >
          Professional chauffeur services delivering unmatched comfort, style,
          and reliability for your most important moments.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <motion.a
            href="tel:+918237835505"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group bg-white text-slate-900 px-10 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all flex items-center space-x-3 shadow-2xl shadow-white/10"
          >
            <span>Book Your Ride</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.a
            href="#fleet"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-full font-semibold text-lg text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all"
          >
            Explore Fleet
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-9 border border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-1.5 bg-white/60 rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-32 overflow-hidden bg-slate-900"
    >
      <div className="absolute inset-0">
        <img
          src="/image.png"
          alt="Premium Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-transparent" />
        {/* Curved Separator */}
        <SectionSeparator className="text-slate-50" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <div className="inline-block p-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
          <Phone size={32} className="text-blue-200" />
        </div>

        <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
          Premium Journey, <span className="text-blue-200 font-light">One Call Away</span>
        </h2>
        
        <p className="text-slate-300 text-lg sm:text-xl mb-10 font-light max-w-2xl mx-auto leading-relaxed">
          Available 24/7 for all your luxury travel needs. Professional service guaranteed.
        </p>

        <a
          href="tel:+918237835505"
          className="inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all hover:scale-105 shadow-2xl shadow-white/10"
        >
          
          <span>+91 823 783 5505</span>
        </a>
      </motion.div>
    </section>
  );
};

// Services Section
const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: <MapPin size={24} />,
      title: "Airport Transfers",
      description:
        "Seamless airport pickup and drop-off with flight tracking, meet & greet services, and guaranteed punctuality.",
      bgImage: "/airplane.jpg",
    },
    {
      icon: <Award size={24} />,
      title: "Corporate Travel",
      description:
        "Professional chauffeur services for business meetings, conferences, and corporate events with complete discretion.",
      bgImage: "/coorporate_trips.jpg",
    },
    {
      icon: <Clock size={24} />,
      title: "City Tours",
      description:
        "Explore destinations in luxury with our guided tours and customizable itineraries tailored to your preferences.",
      bgImage: "/city_tour.jpg",
    },
    {
      icon: <Users size={24} />,
      title: "Event Transportation",
      description:
        "Premium transport for weddings, parties, and special occasions with meticulous attention to every detail.",
      bgImage: "/wedding_trip.jpg",
    },
    {
      icon: <Check size={24} />,
      title: "Long Distance Travel",
      description:
        "Comfortable intercity travel with experienced drivers, premium vehicles, and uncompromising service quality.",
      bgImage: "/friends_trip.jpg",
    },
    {
      icon: <Shield size={24} />,
      title: "Personal Drivers",
      description:
        "Dedicated professional chauffeurs ensuring safety, comfort, and a premium experience on every journey.",
      bgImage: "/professional_drivers.png",
    },
  ];

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-32 overflow-hidden px-4 bg-slate-50"
    >
      <SectionSeparator className="text-slate-50" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <div className="text-center mb-20">
          <span className="text-slate-500 text-sm tracking-[0.4em] uppercase font-medium mb-4 block">
            Excellence in Motion
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-900">
            Our Premium Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative h-[450px] overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {/* Image Container */}
              <div className="absolute inset-0 h-full w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 opacity-90 transition-opacity" />
                <img
                  src={service.bgImage}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 text-white">
                <div className="mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3">
                    {service.title}
                  </h3>
                  <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500">
                    <p className="text-slate-200 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// Benefits Section
const Benefits = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const benefits = [
    {
      icon: <Users size={32} />,
      title: "Expert Chauffeurs",
      subtitle: "Uniformed, trained, and background-checked professionals.",
    },
    {
      icon: <Award size={32} />,
      title: "Premium Fleet",
      subtitle: "Meticulously maintained luxury vehicles for your comfort.",
    },
    {
      icon: <Check size={32} />,
      title: "Guaranteed Punctuality",
      subtitle: "We value your time. On-time pickup, every single time.",
    },
    {
      icon: <Shield size={32} />,
      title: "Discreet & Secure",
      subtitle: "Your privacy and safety are our highest priorities.",
    },
    {
      icon: <Clock size={32} />,
      title: "24/7 Concierge",
      subtitle: "Round-the-clock support for all your travel arrangements.",
    },
    {
      icon: <DollarSign size={32} />,
      title: "Transparent Pricing",
      subtitle: "Competitive rates with no hidden charges or surprises.",
    },
  ];

  return (
    <section
      id="benefits"
      ref={ref}
      className="relative py-32 overflow-hidden bg-white"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="text-slate-500 text-sm tracking-[0.4em] uppercase font-medium mb-4 block">
            The Sanvy Standard
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-900">
            Why Choose Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-slate-50 text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-slate-500 leading-relaxed max-w-xs mx-auto">
                {benefit.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Fleet Section
const Fleet = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const vehicles = [
    {
      name: "Luxury Sedan",
      description:
        "Perfect for business travel and airport transfers with premium comfort and style.",
      image: "/5seater.jpg",
      passengers: "4",
      luggage: "6 Bags",
      features: ["Climate Control", "Leather Seats", "Chauffeur"],
      safety: "5-Star Safety Rating, GPS Tracking",
    },
    {
      name: "Luxury SUV",
      description:
        "Spacious and powerful, ideal for family trips and group travel with maximum comfort.",
      image: "/7seater.jpeg",
      passengers: "6",
      luggage: "10 Bags",
      features: ["Extra Legroom", "Rear Entertainment", "All-Wheel Drive"],
      safety: "Advanced Airbags, Stability Control",
    },
    {
      name: "Executive Van",
      description:
        "Ultimate group transportation with premium amenities and exceptional comfort.",
      image: "/van.webp",
      passengers: "8",
      luggage: "18 Bags",
      features: ["Reclining Seats", "Mood Lighting", "Privacy Glass"],
      safety: "Collision Avoidance, Lane Keep Assist",
    },
  ];

  return (
    <section
      id="fleet"
      ref={ref}
      className="py-32 px-4 relative overflow-hidden bg-slate-50"
    >
      <SectionSeparator className="text-slate-50 opacity-0" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-20">
          <span className="text-slate-500 text-sm tracking-[0.4em] uppercase font-medium mb-4 block">
            The Collection
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-900">
            Our Luxury Fleet
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-display font-bold">
                    {vehicle.name}
                  </h3>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-slate-600 mb-6 leading-relaxed flex-1">
                  {vehicle.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {vehicle.features.slice(0, 3).map((feature, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-xs font-medium text-slate-600 uppercase tracking-wider"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <button 
                  onClick={() => setSelectedVehicle(vehicle)}
                  className="w-full py-4 border border-slate-200 rounded-lg text-slate-900 font-medium hover:bg-slate-900 hover:text-white transition-colors uppercase tracking-widest text-xs"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Vehicle Details Modal */}
      <AnimatePresence>
        {selectedVehicle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center px-4 bg-slate-900/60 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedVehicle(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedVehicle(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/20 backdrop-blur-md rounded-full text-slate-900 hover:bg-white transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-full min-h-[300px]">
                  <img
                    src={selectedVehicle.image}
                    alt={selectedVehicle.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-3xl font-display font-bold mb-2">
                      {selectedVehicle.name}
                    </h3>
                  </div>
                </div>

                <div className="p-8 md:p-10 bg-white">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">
                    Specifications
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="flex items-center gap-3 text-slate-700">
                      <Users className="w-5 h-5 text-blue-500" />
                      <span className="font-medium">{selectedVehicle.passengers} Passengers</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Shield className="w-5 h-5 text-blue-500" />
                      <span className="font-medium">Complete Safety</span>
                    </div>
                    {/* Replaced 'Bag' with 'DollarSign' as generic luggage icon isn't imported, but Luggage text is clear */}
                    <div className="flex items-center gap-3 text-slate-700">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-blue-500"
                      >
                        <path d="M6 20h12a2 2 0 0 0 2-2V8H4v10a2 2 0 0 0 2 2Z" />
                        <path d="M8 8V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4" />
                      </svg>
                      <span className="font-medium">{selectedVehicle.luggage}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Award className="w-5 h-5 text-blue-500" />
                      <span className="font-medium">Premium Interior</span>
                    </div>
                  </div>

                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                    Key Features
                  </h4>
                  <ul className="space-y-3 mb-8">
                    {selectedVehicle.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-600">
                        <Check className="w-4 h-4 text-blue-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="tel:+918237835505"
                    className="block w-full text-center bg-slate-900 text-white py-4 rounded-lg font-bold hover:bg-blue-600 transition-colors"
                  >
                    BOOK THIS VEHICLE
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-slate-950 text-slate-300 py-20 px-4 border-t border-slate-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <h4 className="text-white font-display text-2xl font-bold mb-8">
              Sanvy Tours
            </h4>
            <p className="text-slate-400 mb-8 leading-relaxed font-light">
              Elevating your journey with unmatched professionalism and luxury. 
              Experience the difference of premium chauffeur services.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/sanvy_tours?igsh=emtlaXRqbzZuM3N4"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 text-white transition-all"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-display text-lg font-bold mb-8">
              Quick Links
            </h4>
            <div className="space-y-4">
              {["Home", "Services", "Benefits", "Fleet"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-sm text-slate-400 hover:text-white transition-colors uppercase tracking-wider"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-display text-lg font-bold mb-8">Services</h4>
            <div className="space-y-4">
              {[
                "Airport Transfers",
                "Corporate Travel",
                "City Tours",
                "Event Transportation",
                "Long Distance",
              ].map((service) => (
                <p key={service} className="text-sm text-slate-400 hover:text-white cursor-default transition-colors">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-display text-lg font-bold mb-8">
              Contact
            </h4>
            <div className="space-y-6">
              <a
                href="tel:+918237835505"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                aria-label="Call +91 823 783 5505"
              >
                <Phone size={18} className="text-slate-600" />
                <span>+91 823 783 5505</span>
              </a>
              <a
                href="tel:+918421720599"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                aria-label="Call +91 842 172 0599"
              >
                <Phone size={18} className="text-slate-600" />
                <span>+91 842 172 0599</span>
              </a>
              <a
                href="mailto:sanvy.tt@gmail.com"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                aria-label="Email sanvy.tt@gmail.com"
              >
                <Mail size={18} className="text-slate-600" />
                <span>sanvy.tt@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin size={18} className="text-slate-600" />
                <span>Pune, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Sanvy Tours & Travels. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function App() {
  return (
    <div className="font-body bg-slate-50 min-h-screen">
      <Navigation />
      <Hero />
      <CTASection />
      <Services />
      <Benefits />
      <Fleet />
      <Footer />
    </div>
  );
}