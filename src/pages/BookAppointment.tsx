import React, { useState, useEffect } from 'react';
import { Stethoscope, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Listen for messages from the iframe (Google Form)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Check if the message is from Google Forms
      if (event.origin === 'https://docs.google.com') {
        if (event.data && event.data.type === 'form-submit') {
          setFormSubmitted(true);
          setShowConfirmation(true);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Alternative: Show confirmation after a delay (since Google Forms don't send messages)
  useEffect(() => {
    const timer = setTimeout(() => {
      // This is a fallback - in reality, Google Forms don't send submission confirmations
      // But we can show a helpful message
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleManualConfirmation = () => {
    setShowConfirmation(true);
  };

  const goToConfirmationPage = () => {
    navigate('/confirmation');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <Stethoscope className="h-10 w-10 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Book Your Appointment</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fill out the form below to schedule your home healthcare service. Our team will contact you shortly to confirm your appointment.
          </p>
        </div>

        {/* Google Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Appointment Request Form</h2>
            <p className="text-gray-600">Fill out the form below and submit directly to our system.</p>
          </div>
          
          <div className="flex justify-center">
            <iframe 
              src="https://docs.google.com/forms/d/e/1FAIpQLSdHZMRC_MLAD0OG9yLfKBMnqqGEjmZE9coe9i-FrTFEFznaHw/viewform?embedded=true" 
              width="100%" 
              height={2015} 
              frameBorder="0" 
              marginHeight={0} 
              marginWidth={0}
              title="Appointment Request Form"
              className="rounded-lg border border-gray-200"
            >
              Loading…
            </iframe>
          </div>
          
          <div className="mt-6 text-center space-y-4">
            {/* Manual Confirmation Button */}
            <div>
              <button
                onClick={handleManualConfirmation}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                I've Submitted the Form
              </button>
            </div>

            {/* Confirmation Message */}
            {showConfirmation && (
              <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center justify-center mb-4">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-green-800 mb-2">
                  Thank You! Your Appointment Request Has Been Submitted
                </h3>
                <p className="text-green-700 mb-4">
                  We have received your appointment request. Our team will contact you within 2 hours to confirm your appointment details.
                </p>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={goToConfirmationPage}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    View Confirmation Details
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                  
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="text-sm text-gray-500">
              <p className="mb-2">
                <strong>After submitting the form above:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-1 text-left max-w-md mx-auto">
                <li>Fill out all required fields in the Google Form</li>
                <li>Click the "Submit" button</li>
                <li>Click "I've Submitted the Form" button below</li>
                <li>View your confirmation details</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;