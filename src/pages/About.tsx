import React from 'react';
import { Heart, Award, Users, Shield, Stethoscope, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      experience: '15+ years',
      specialization: 'Internal Medicine',
      image: 'SJ'
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Senior Physician',
      experience: '12+ years',
      specialization: 'Family Medicine',
      image: 'MC'
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Diagnostic Specialist',
      experience: '10+ years',
      specialization: 'Radiology',
      image: 'ER'
    },
    {
      name: 'Lisa Thompson',
      role: 'Head of Operations',
      experience: '8+ years',
      specialization: 'Healthcare Management',
      image: 'LT'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'We prioritize our patients\' comfort and convenience by bringing healthcare directly to their homes.'
    },
    {
      icon: Shield,
      title: 'Safety & Quality',
      description: 'All our professionals are licensed, insured, and follow strict safety protocols and quality standards.'
    },
    {
      icon: Clock,
      title: 'Timely Service',
      description: 'We respect your time and ensure prompt, reliable service delivery at your scheduled appointments.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service delivery and patient care experience.'
    }
  ];

  const achievements = [
    { number: '10,000+', label: 'Happy Patients' },
    { number: '50+', label: 'Healthcare Professionals' },
    { number: '25+', label: 'Cities Covered' },
    { number: '99%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">About HealthCare+</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're revolutionizing healthcare delivery by bringing professional medical services directly to your home. 
              Our mission is to make quality healthcare accessible, convenient, and affordable for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                To transform healthcare delivery by providing convenient, high-quality medical services at patients' homes, 
                making healthcare more accessible and reducing the burden of traditional clinic visits.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span className="text-gray-700">24/7 healthcare availability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span className="text-gray-700">Licensed healthcare professionals</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <span className="text-gray-700">State-of-the-art medical equipment</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-blue-100 leading-relaxed">
                To become the leading home healthcare provider, creating a world where quality medical care is accessible 
                to everyone, regardless of their location or mobility constraints. We envision a future where healthcare 
                comes to you, not the other way around.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape our approach to healthcare delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our dedicated team of healthcare professionals and support staff work tirelessly to provide you with the best care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">{member.image}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm mb-1">{member.specialization}</p>
                <p className="text-gray-500 text-sm">{member.experience} experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Achievements</h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Numbers that reflect our commitment to providing exceptional healthcare services.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{achievement.number}</div>
                <div className="text-blue-100 text-lg">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-8 flex items-center justify-center">
            <Stethoscope className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Ready to Experience Healthcare at Home?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of satisfied patients who have chosen HealthCare+ for convenient, quality healthcare services.
          </p>
          <a
            href="/book-appointment"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors transform hover:scale-105 duration-200"
          >
            Book Your Appointment Today
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;