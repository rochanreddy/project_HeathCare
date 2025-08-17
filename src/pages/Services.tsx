import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, TestTube, Camera, Activity, Clipboard, Heart, Thermometer, Pill } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Stethoscope,
      title: 'Doctor Consultation',
      description: 'Get professional medical consultation from experienced doctors at your home. Comprehensive health assessment and treatment recommendations.',
      price: '1000/-'
    },
    {
      icon: TestTube,
      title: 'Blood Test',
      description: 'Complete blood panel testing including CBC, lipid profile, blood sugar, and more. Quick sample collection with accurate lab results.',
      price: '1200/-'
    },
    {
      icon: Camera,
      title: 'X-Ray',
      description: 'Digital X-ray services for bone fractures, chest examination, and diagnostic imaging. Portable equipment with instant results.',
      price: '1500/-'
    },
    {
      icon: Activity,
      title: 'Diabetes Check',
      description: 'Comprehensive diabetes screening including glucose tolerance test, HbA1c, and blood sugar monitoring with dietary advice.',
      price: '2500/-'
    },
    {
      icon: Clipboard,
      title: 'Full Body Checkup',
      description: 'Complete health package including vital signs, blood tests, ECG, and general physician consultation for overall wellness.',
      price: '2800/-'
    },
    {
      icon: Heart,
      title: 'ECG Test',
      description: 'Electrocardiogram testing to monitor heart rhythm and detect cardiovascular conditions. Professional cardiac assessment.',
      price: '1800/-'
    },
    {
      icon: Thermometer,
      title: 'Fever Screening',
      description: 'Complete fever evaluation including temperature monitoring, symptom assessment, and treatment recommendations.',
      price: '1300/-'
    },
    {
      icon: Pill,
      title: 'Medicine Delivery',
      description: 'Prescription medicine delivery service with consultation. Get your medications delivered safely to your doorstep.',
      price: '1400/-'
    }
  ];

  const handleBookNow = () => {
    navigate('/book-appointment');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We provide comprehensive healthcare services at your home with qualified professionals, 
            modern equipment, and affordable pricing. Choose from our wide range of medical services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex flex-col h-full">
                <div className="flex flex-col items-center text-center space-y-4 flex-grow">
                  <div className="bg-blue-100 p-4 rounded-full">
                    <service.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">{service.description}</p>
                  <div className="text-2xl font-bold text-blue-600">{service.price}</div>
                </div>
                <button
                  onClick={handleBookNow}
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-colors font-medium mt-4"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Why Choose Our Services?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <Stethoscope className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Qualified Professionals</h3>
              <p className="text-gray-600">Licensed doctors and technicians with years of experience</p>
            </div>
            <div className="text-center space-y-4">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Modern Equipment</h3>
              <p className="text-gray-600">Latest medical equipment for accurate diagnosis</p>
            </div>
            <div className="text-center space-y-4">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <Activity className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Quick Results</h3>
              <p className="text-gray-600">Fast and accurate test results delivered promptly</p>
            </div>
            <div className="text-center space-y-4">
              <div className="bg-orange-100 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <Clipboard className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Affordable Pricing</h3>
              <p className="text-gray-600">Competitive rates with no hidden charges</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;