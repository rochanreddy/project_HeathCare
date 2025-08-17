import React, { useState } from 'react';
import { submitToGoogleForm, getAppointmentFormFieldIds, findMissingFieldIds } from '../utils/googleFormUtils';

const FormSubmissionTester: React.FC = () => {
  const [testData, setTestData] = useState({
    patientName: 'Test User',
    age: '25',
    phone: '+1234567890',
    email: 'test@example.com',
    service: 'General Consultation',
    location: '123 Test Street',
    preferredDate: '2024-01-15',
    preferredTime: '10:00 AM',
    notes: 'This is a test appointment'
  });

  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<string>('');

  const handleTestSubmission = async () => {
    setIsTesting(true);
    setTestResult('');

    try {
      console.log('🧪 Starting form submission test...');
      
      const fieldIds = getAppointmentFormFieldIds();
      console.log('📋 Field IDs being used:', fieldIds);
      
      // Test submission
      await submitToGoogleForm(testData, fieldIds);
      
      setTestResult('✅ Test submission completed! Check your Google Form responses tab.');
      
      // Clear form after successful submission
      setTestData({
        patientName: '',
        age: '',
        phone: '',
        email: '',
        service: '',
        location: '',
        preferredDate: '',
        preferredTime: '',
        notes: ''
      });
      
    } catch (error) {
      console.error('Test submission error:', error);
      setTestResult(`❌ Test submission failed: ${error}`);
    } finally {
      setIsTesting(false);
    }
  };

  const handleShowFieldIds = () => {
    const fieldIds = getAppointmentFormFieldIds();
    console.log('📋 Current field IDs:', fieldIds);
    setTestResult('📋 Field IDs logged to console. Check browser console for details.');
  };

  const handleFindMissingIds = () => {
    findMissingFieldIds();
    setTestResult('🔍 Missing field ID finder activated. Check browser console for instructions.');
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Form Submission Tester</h2>
      
      <div className="space-y-4 mb-6">
        <button
          onClick={handleTestSubmission}
          disabled={isTesting}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium"
        >
          {isTesting ? 'Testing Submission...' : 'Test Form Submission'}
        </button>
        
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={handleShowFieldIds}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Show Field IDs
          </button>
          
          <button
            onClick={handleFindMissingIds}
            className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
          >
            Find Missing IDs
          </button>
        </div>
      </div>

      {testResult && (
        <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-gray-800">{testResult}</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-semibold text-blue-800 mb-2">Testing Instructions:</h3>
        <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
          <li>Click "Test Form Submission" to submit test data</li>
          <li>Check browser console for detailed logs</li>
          <li>Go to your Google Form → Responses tab</li>
          <li>Look for new test submission</li>
          <li>If no response, check field IDs are correct</li>
        </ol>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p><strong>Test Data:</strong></p>
        <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-x-auto">
          {JSON.stringify(testData, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default FormSubmissionTester;
