import { useState } from 'react';
import {
  Camera,
  Phone,
  MapPin,
  Mail,
  Clock,
  ChevronRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Heart,
  Users,
  Mountain,
  PartyPopper,
  MessageCircle,
} from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [galleryFilter, setGalleryFilter] = useState('all');

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const whatsappNumber = '919876543210';
  const phoneNumber = '+91 98765 43210';
  const address = '123 Main Street, City Center, City - 500001';
  const email = 'contact@saanvika.com';

  const services = [
    {
      icon: Heart,
      title: 'Wedding Photography',
      description: 'Capture your special day with cinematic storytelling and timeless moments.',
      price: 'Starting at $999',
      image: 'https://images.pexels.com/photos/1128785/pexels-photo-1128785.jpeg?w=600',
    },
    {
      icon: Users,
      title: 'Portrait Sessions',
      description: 'Professional portraits that showcase your personality and style.',
      price: 'Starting at $199',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=600',
    },
    {
      icon: PartyPopper,
      title: 'Event Coverage',
      description: 'Full coverage for corporate events, birthdays, and celebrations.',
      price: 'Starting at $349',
      image: 'https://images.pexels.com/photos/1194195/pexels-photo-1194195.jpeg?w=600',
    },
    {
      icon: Mountain,
      title: 'Nature & Landscape',
      description: 'Stunning landscapes and nature photography for prints and licensing.',
      price: 'Starting at $149',
      image: 'https://images.pexels.com/photos/1421903/pexels-photo-1421903.jpeg?w=600',
    },
  ];

  const galleryImages = [
    { category: 'wedding', src: 'https://images.pexels.com/photos/1128785/pexels-photo-1128785.jpeg?w=800', alt: 'Wedding ceremony' },
    { category: 'wedding', src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?w=800', alt: 'Wedding couple' },
    { category: 'portrait', src: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=800', alt: 'Portrait session' },
    { category: 'portrait', src: 'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?w=800', alt: 'Family portrait' },
    { category: 'event', src: 'https://images.pexels.com/photos/1194195/pexels-photo-1194195.jpeg?w=800', alt: 'Corporate event' },
    { category: 'event', src: 'https://images.pexels.com/photos/1691893/pexels-photo-1691893.jpeg?w=800', alt: 'Birthday party' },
    { category: 'nature', src: 'https://images.pexels.com/photos/1421903/pexels-photo-1421903.jpeg?w=800', alt: 'Mountain landscape' },
    { category: 'nature', src: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?w=800', alt: 'Sunset view' },
  ];

  const testimonials = [
    {
      name: 'Priya & Rahul',
      event: 'Wedding Photography',
      text: 'Saanvika captured our wedding perfectly! Every emotion, every moment was preserved beautifully. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Amit Sharma',
      event: 'Corporate Event',
      text: 'Professional, punctual, and delivered exceptional quality. The photos exceeded our expectations.',
      rating: 5,
    },
    {
      name: 'Meera Family',
      event: 'Family Portrait',
      text: 'Great experience! Made everyone feel comfortable and the photos turned out amazing.',
      rating: 5,
    },
  ];

  const filteredImages = galleryFilter === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === galleryFilter);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Camera className="w-8 h-8 text-primary-600" />
              <span className="font-display text-xl font-semibold text-gray-900">Saanvika</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {['home', 'gallery', 'services', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className={`capitalize text-sm font-medium transition-colors ${
                    activeSection === item ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
                  }`}
                >
                  {item}
                </button>
              ))}
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to inquire about photography services`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              {['home', 'gallery', 'services', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className="block w-full text-left capitalize text-gray-600 hover:text-primary-600 py-2"
                >
                  {item}
                </button>
              ))}
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                <Phone className="w-4 h-4" />
                Book Now
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16">
        <div className="relative min-h-[90vh] flex items-center">
          <div className="absolute inset-0">
            <img
              src="https://images.pexels.com/photos/1253474/pexels-photo-1253474.jpeg?w=1600"
              alt="Photography studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-transparent" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-2xl">
              <p className="text-primary-300 font-medium tracking-wide uppercase text-sm mb-4">
                Professional Photography
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Capturing Your <span className="text-primary-400">Precious Moments</span> Forever
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-xl">
                From weddings to corporate events, we bring your stories to life through stunning photography that you'll treasure for years to come.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to inquire about photography services`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-all hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
                <button
                  onClick={() => scrollTo('gallery')}
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-all border border-white/20"
                >
                  View Gallery
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stats */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Happy Clients' },
              { number: '1000+', label: 'Photos Delivered' },
              { number: '10+', label: 'Years Experience' },
              { number: '4.9', label: 'Star Rating' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="font-display text-3xl sm:text-4xl font-bold text-primary-600">{stat.number}</p>
                <p className="text-gray-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary-600 font-medium uppercase tracking-wide text-sm mb-2">Our Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Featured Gallery
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse through our collection of stunning photographs from weddings, portraits, events, and nature.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {['all', 'wedding', 'portrait', 'event', 'nature'].map((filter) => (
              <button
                key={filter}
                onClick={() => setGalleryFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                  galleryFilter === filter
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((img, i) => (
              <div
                key={i}
                className="relative group overflow-hidden rounded-xl aspect-square"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium capitalize">{img.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary-600 font-medium uppercase tracking-wide text-sm mb-2">What We Offer</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Photography Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Professional photography services tailored to your needs. Every package includes editing, digital delivery, and personal consultation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-2 rounded-full">
                    <service.icon className="w-5 h-5 text-primary-600" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <p className="text-primary-600 font-semibold">{service.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to get a custom quote for photography services`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-all"
            >
              Get Custom Quote
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary-600 font-medium uppercase tracking-wide text-sm mb-2">Testimonials</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl p-8 relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-secondary-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1267616/pexels-photo-1267616.jpeg?w=800"
                alt="Photographer at work"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-xl shadow-lg hidden md:block">
                <p className="font-display text-4xl font-bold">10+</p>
                <p className="text-primary-100">Years Experience</p>
              </div>
            </div>

            <div>
              <p className="text-primary-600 font-medium uppercase tracking-wide text-sm mb-2">About Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Passionate About Capturing Stories
              </h2>
              <p className="text-gray-600 mb-6">
                Saanvika Photogallery has been a trusted name in professional photography for over a decade. We specialize in capturing life's most precious moments with artistic vision and technical excellence.
              </p>
              <p className="text-gray-600 mb-6">
                Our team of skilled photographers brings creativity, professionalism, and a personal touch to every project. We believe every photograph should tell a story and evoke emotions that last a lifetime.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <Camera className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Modern Equipment</p>
                    <p className="text-sm text-gray-600">Latest cameras & lenses</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <Users className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Expert Team</p>
                    <p className="text-sm text-gray-600">Skilled professionals</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <Clock className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Quick Delivery</p>
                    <p className="text-sm text-gray-600">Fast turnaround time</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <Heart className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Quality Editing</p>
                    <p className="text-sm text-gray-600">Professional post-processing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary-600 font-medium uppercase tracking-wide text-sm mb-2">Get In Touch</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Contact Us Today
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ready to book your session? Reach out through WhatsApp, call us, or visit our studio.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group"
              >
                <div className="bg-green-500 p-3 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">WhatsApp Us</p>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 ml-auto group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                className="flex items-center gap-4 p-4 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors group"
              >
                <div className="bg-primary-600 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Call Us</p>
                  <p className="text-gray-600">{phoneNumber}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 ml-auto group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group"
              >
                <div className="bg-blue-500 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Email Us</p>
                  <p className="text-gray-600">{email}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 ml-auto group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-gray-500 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Visit Our Studio</p>
                  <p className="text-gray-600">{address}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-gray-500 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Business Hours</p>
                  <p className="text-gray-600">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-gray-600">Sunday: 10:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-96 lg:h-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.6!2d78.47!3d17.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIyJzQ4LjAiTiA3OMKwMjgnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Saanvika Photogallery Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Capture Your Special Moments?
          </h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Book your photography session today and let us create beautiful memories that last a lifetime.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to book a photography session`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Now
            </a>
            <a
              href={`tel:${phoneNumber.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-800 transition-all border border-primary-500"
            >
              <Phone className="w-5 h-5" />
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Camera className="w-8 h-8 text-primary-400" />
                <span className="font-display text-xl font-semibold text-white">Saanvika Photogallery</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Professional photography services for weddings, portraits, events, and more. Capturing your precious moments with artistic excellence.
              </p>
              <div className="flex gap-4">
                <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {['home', 'gallery', 'services', 'about', 'contact'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollTo(link)}
                      className="hover:text-white capitalize transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">Wedding Photography</button></li>
                <li><button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">Portrait Sessions</button></li>
                <li><button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">Event Coverage</button></li>
                <li><button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">Nature Photography</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-8 text-center">
            <p>&copy; 2024 Saanvika Photogallery. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to inquire about photography services`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110 z-50"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}

export default App;
