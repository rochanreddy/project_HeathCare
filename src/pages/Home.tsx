import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Stethoscope, TestTube, Camera, Activity, Clipboard, Heart, CheckCircle, MapPin, Clock } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';

const Home = () => {
  const services = [
    {
      icon: Stethoscope,
      title: 'Doctor Consultation',
      description: 'Expert medical consultation at your home with experienced doctors.',
    },
    {
      icon: TestTube,
      title: 'Blood Test',
      description: 'Comprehensive blood tests with accurate results delivered quickly.',
    },
    {
      icon: Camera,
      title: 'X-Ray',
      description: 'Digital X-ray services at your doorstep with instant results.',
    },
    {
      icon: Activity,
      title: 'Diabetes Check',
      description: 'Complete diabetes screening and monitoring services.',
    },
    {
      icon: Clipboard,
      title: 'Full Body Checkup',
      description: 'Comprehensive health checkup packages for complete wellness.',
    },
    {
      icon: Heart,
      title: 'ECG Test',
      description: 'Professional ECG testing to monitor your heart health.',
    },
  ];

  const testimonials = [
    {
      name: 'Rohith',
      location: 'Hyderabad , india',
      rating: 5,
      comment: 'Amazing service! The doctor arrived on time and was very professional. Highly recommend for home consultations.',
    },
    {
      name: 'rochan',
      location: 'mediapally , hyderabad',
      rating: 5,
      comment: 'Got my blood test done at home. Very convenient and the results were accurate. Great experience overall.',
    },
    {
      name: 'madhu',
      location: 'uppal , hyderabad',
      rating: 4,
      comment: 'Professional staff and quick service. The X-ray at home saved me so much time. Will use again!',
    },
  ];

  const howItWorks = [
    {
      icon: MapPin,
      title: 'Select Service & Location',
      description: 'Choose your required medical service and provide your location details.',
    },
    {
      icon: Clipboard,
      title: 'Submit Appointment',
      description: 'Fill out the appointment form with your preferred date and time.',
    },
    {
      icon: CheckCircle,
      title: 'Doctor/Tester Visits You',
      description: 'Our qualified professional visits your home at the scheduled time.',
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Consult Doctors & Book
                <span className="text-blue-600"> Medical Tests</span> at Your Home
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Convenient, trusted, and fast healthcare services at your doorstep. Get professional medical care without leaving your home.
              </p>
              <Link
                to="/book-appointment"
                className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors transform hover:scale-105 duration-200"
              >
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <span className="font-semibold text-gray-800">24/7 Available</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Stethoscope className="h-6 w-6 text-blue-600" />
                    </div>
                    <span className="font-semibold text-gray-800">Expert Doctors</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <Clock className="h-6 w-6 text-purple-600" />
                    </div>
                    <span className="font-semibold text-gray-800">Quick Service</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive healthcare services at your home with qualified professionals and modern equipment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple steps to get healthcare services at your home
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="relative">
                  <div className="bg-blue-100 p-6 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
                    <step.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  {index < howItWorks.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-blue-200" style={{ transform: 'translateX(-50%)' }} />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">What Our Patients Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Read testimonials from our satisfied patients who experienced quality healthcare at home.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                location={testimonial.location}
                rating={testimonial.rating}
                comment={testimonial.comment}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Book your test or consultation now!
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Don't wait for healthcare. Get professional medical services delivered to your home today.
          </p>
          <Link
            to="/book-appointment"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105 duration-200"
          >
            Schedule Appointment
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;