import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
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
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900" />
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
    const handleScroll = () => setScrolled(window.scrollY > 50);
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
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-xl border-b border-amber-500/20 shadow-lg shadow-amber-500/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/sanvy_logo.png"
                alt="Sanvy Tours & Travels Logo"
                className="w-14 h-14 object-contain drop-shadow-md"
                loading="lazy"
                decoding="async"
              />
              <span className="text-white font-bold text-lg hidden sm:block tracking-wide">
                Sanvy Tours & Travels
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-200 hover:text-amber-400 transition-colors text-sm font-medium tracking-wide"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+918237835505"
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm hover:shadow-lg hover:shadow-amber-500/50 transition-all hover:-translate-y-0.5"
              >
                BOOK NOW
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 relative z-[60]"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Full Screen */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-0 z-[55] md:hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900"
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
                className="text-3xl font-bold text-white hover:text-amber-400 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="tel:+918237835505"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 }}
              className="mt-8 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 px-12 py-4 rounded-full font-bold text-xl shadow-2xl shadow-amber-500/50"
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
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0">
        <ProgressiveVideo
          src="/hero_video.mp4"
          className="w-full h-full object-cover brightness-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/50 via-blue-900/40 to-slate-900/50"></div>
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
          className="inline-flex items-center space-x-2 bg-amber-500/20 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-amber-400/30 shadow-xl"
        >
          <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
          <span className="text-white font-semibold text-sm tracking-wide">
            Premium Transport Service
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight px-4"
        >
          <span className="text-white drop-shadow-2xl">Experience Luxury</span>
          <br />
          <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent drop-shadow-2xl">
            On Every Journey
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-lg px-4"
        >
          Professional chauffeur services delivering unmatched comfort, style,
          and reliability for all your travel needs
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="tel:+918237835505"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 px-10 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all flex items-center space-x-2"
          >
            <span>Book Your Ride</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.a
            href="#fleet"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all border-2 border-white/30 shadow-xl"
          >
            View Fleet
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-white rounded-full"></div>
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
      className="relative py-24 overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900"
    >
      <div className="absolute inset-0">
        <img
          src="/sedan_luxury.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      <div className="absolute inset-0 opacity-25">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl shadow-amber-500/50"
        >
          <Phone size={48} className="text-slate-900" />
        </motion.div>

        <h2 className="text-4xl font-bold text-white mb-4">
          24/7 Premium Service Available
        </h2>
        <a
          href="tel:+918237835505"
          className="text-5xl font-bold text-amber-400 hover:text-yellow-500 transition-colors"
        >
          +91 823 783 5505
        </a>
        <p className="text-gray-300 mt-4 text-lg">
          Always Ready • Always Professional
        </p>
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
      icon: <MapPin size={32} />,
      title: "Airport Transfers",
      description:
        "Seamless airport pickup and drop-off with flight tracking, meet & greet services, and guaranteed punctuality.",
      bgImage: "/airplane.jpg",
    },
    {
      icon: <Award size={32} />,
      title: "Corporate Travel",
      description:
        "Professional chauffeur services for business meetings, conferences, and corporate events with complete discretion.",
      bgImage: "/coorporate_trips.jpg",
    },
    {
      icon: <Clock size={32} />,
      title: "City Tours",
      description:
        "Explore destinations in luxury with our guided tours and customizable itineraries tailored to your preferences.",
      bgImage: "/city_tour.jpg",
    },
    {
      icon: <Users size={32} />,
      title: "Event Transportation",
      description:
        "Premium transport for weddings, parties, and special occasions with meticulous attention to every detail.",
      bgImage: "/wedding_trip.jpg",
    },
    {
      icon: <Check size={32} />,
      title: "Long Distance Travel",
      description:
        "Comfortable intercity travel with experienced drivers, premium vehicles, and uncompromising service quality.",
      bgImage: "/friends_trip.jpg",
    },
    {
      icon: <Shield size={32} />,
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
      className="relative py-24 overflow-hidden px-4"
    >
      {/* Golden Particle Background Video */}
      <div className="absolute inset-0">
        <ProgressiveVideo
          src="/golden_particles.mp4"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <div className="text-amber-400 text-sm tracking-[0.3em] font-semibold mb-4">
            WHAT WE OFFER
          </div>
          <h2 className="text-5xl font-bold text-white">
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
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative overflow-hidden rounded-2xl border border-amber-400/30 shadow-xl hover:shadow-amber-500/40 transition-all group"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.bgImage}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover brightness-[0.4] scale-105 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80 group-hover:from-black/50 group-hover:via-black/40 group-hover:to-black/70 transition-all" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center mb-4 sm:mb-5 text-black shadow-lg shadow-amber-500/30">
                  {service.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-100 text-sm sm:text-base leading-relaxed">
                  {service.description}
                </p>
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
      icon: <Users size={40} />,
      title: "Expert Drivers",
      subtitle: "Highly trained professionals",
    },
    {
      icon: <Award size={40} />,
      title: "Luxury Experience",
      subtitle: "Premium comfort guaranteed",
    },
    {
      icon: <Check size={40} />,
      title: "Punctual Service",
      subtitle: "Always on time, every time",
    },
    {
      icon: <Shield size={40} />,
      title: "Safe & Secure",
      subtitle: "Your safety is our priority",
    },
    {
      icon: <Clock size={40} />,
      title: "24/7 Availability",
      subtitle: "Round-the-clock service",
    },
    {
      icon: <DollarSign size={40} />,
      title: "Fair Pricing",
      subtitle: "Transparent and competitive",
    },
  ];

  return (
    <section
      id="benefits"
      ref={ref}
      className="relative py-16 sm:py-24 overflow-hidden bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900"
    >
      <div className="absolute inset-0">
        <img
          src="/interior.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-20"
        />
      </div>
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="text-amber-400 text-sm tracking-[0.3em] font-semibold mb-4">
            WHY CHOOSE US
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Our Benefits</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ rotateY: 360 }}
                transition={{ duration: 0.6 }}
                className="w-20 h-20 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl shadow-amber-500/50 group-hover:shadow-amber-500/70 text-slate-900"
              >
                <div className="scale-75 sm:scale-100">{benefit.icon}</div>
              </motion.div>
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-1 sm:mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-300">{benefit.subtitle}</p>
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

  const vehicles = [
    {
      name: "Luxury Sedan",
      description:
        "Perfect for business travel and airport transfers with premium comfort and style.",
      image: "/5seater.jpg",
      features: ["4 Passengers", "3 Luggage", "Premium"],
    },
    {
      name: "Luxury SUV",
      description:
        "Spacious and powerful, ideal for family trips and group travel with maximum comfort.",
      image: "/7seater.jpeg",
      features: ["6 Passengers", "5 Luggage", "Spacious"],
    },
    {
      name: "Luxury Van",
      description:
        "Ultimate group transportation with premium amenities and exceptional comfort.",
      image: "/van.webp",
      features: ["8 Passengers", "8 Luggage", "Executive"],
    },
  ];

  return (
    <section
      id="fleet"
      ref={ref}
      className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <div className="text-amber-600 text-sm tracking-[0.3em] font-semibold mb-4">
            OUR VEHICLES
          </div>
          <h2 className="text-5xl font-bold text-slate-900">Luxury Fleet</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -15 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-amber-400 transition-all shadow-xl hover:shadow-2xl"
            >
              <div className="relative h-48 sm:h-64 bg-gradient-to-br from-slate-100 to-blue-100 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-radial from-amber-500/10 to-transparent" />
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  loading="lazy"
                  className="relative z-10 w-4/5 h-auto object-contain filter drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 sm:mb-3">
                  {vehicle.name}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mb-4 sm:mb-6 leading-relaxed">
                  {vehicle.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {vehicle.features.map((feature, i) => (
                    <span
                      key={i}
                      className="bg-amber-50 border border-amber-300 text-amber-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 border-t border-amber-500/20 px-4 py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h4 className="text-amber-400 text-xl font-bold mb-6">
              SANVY TOURS & TRAVELS
            </h4>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted partner for premium luxury transportation services.
              Experience comfort, professionalism, and reliability.
            </p>
            <a
              href="https://www.instagram.com/sanvy_tours?igsh=emtlaXRqbzZuM3N4"
              className="inline-flex items-center justify-center w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-full hover:bg-gradient-to-br hover:from-amber-400 hover:to-yellow-600 hover:border-transparent transition-all group"
            >
              <Instagram
                size={20}
                className="text-amber-400 group-hover:text-slate-900 transition-colors"
              />
            </a>
          </div>

          <div>
            <h4 className="text-amber-400 text-lg font-bold mb-6">
              Quick Links
            </h4>
            <div className="space-y-3">
              {["Home", "Services", "Benefits", "Fleet"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-gray-300 hover:text-amber-400 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-amber-400 text-lg font-bold mb-6">Services</h4>
            <div className="space-y-3">
              {[
                "Airport Transfers",
                "Corporate Travel",
                "City Tours",
                "Event Transportation",
                "Long Distance",
              ].map((service) => (
                <p key={service} className="text-gray-300">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-amber-400 text-lg font-bold mb-6">
              Contact Us
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+918237835505"
                className="flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-colors"
              >
                <Phone size={16} />
                +91 823 783 5505
              </a>
              <a
                href="tel:+918421720599"
                className="flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-colors"
              >
                <Phone size={16} />
                +91 842 172 0599
              </a>
              <a
                href="mailto:sanvy.tt@gmail.com"
                className="flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-colors"
              >
                <Mail size={16} />
                sanvy.tt@gmail.com
              </a>
              <p className="flex items-center gap-2 text-gray-300">
                <MapPin size={16} />
                Pune, India
              </p>
              <p className="text-gray-300">Available 24/7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-500/20 pt-8 text-center text-gray-300">
          <p>
            &copy; {new Date().getFullYear()} SANVY TOURS & TRAVELS. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function App() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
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