import React, { useState } from 'react';
import { submitToGoogleForm, openGoogleFormWithPrefilledData, getAppointmentFormFieldIds } from '../utils/googleFormUtils';

const GoogleFormTester: React.FC = () => {
  const [testData, setTestData] = useState({
    patientName: 'Test User',
    age: '25',
    phone: '+1234567890',
    email: 'test@example.com',
    service: 'General Consultation',
    location: '123 Test Street, Test City',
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
      const fieldIds = getAppointmentFormFieldIds();
      console.log('Using field IDs:', fieldIds);
      
      await submitToGoogleForm(testData, fieldIds);
      setTestResult('✅ Test submission completed successfully! Check your Google Form responses.');
    } catch (error) {
      console.error('Test submission error:', error);
      setTestResult(`❌ Test submission failed: ${error}`);
    } finally {
      setIsTesting(false);
    }
  };

  const handleTestPrefilledForm = () => {
    const fieldIds = getAppointmentFormFieldIds();
    console.log('Opening prefilled form with field IDs:', fieldIds);
    openGoogleFormWithPrefilledData(testData, fieldIds);
    setTestResult('🔗 Opened Google Form with pre-filled data in new tab');
  };

  const handleShowFieldIds = () => {
    const fieldIds = getAppointmentFormFieldIds();
    console.log('Current field IDs:', fieldIds);
    setTestResult(`📋 Field IDs logged to console. Check browser console for details.`);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Google Form Integration Tester</h2>
      
      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={handleTestSubmission}
            disabled={isTesting}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isTesting ? 'Testing...' : 'Test Direct Submission'}
          </button>
          
          <button
            onClick={handleTestPrefilledForm}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Test Pre-filled Form
          </button>
        </div>
        
        <button
          onClick={handleShowFieldIds}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 w-full"
        >
          Show Current Field IDs
        </button>
      </div>

      {testResult && (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-gray-800">{testResult}</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="font-semibold text-yellow-800 mb-2">Important Notes:</h3>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• This tester uses the current field ID mapping</li>
          <li>• Check browser console for detailed field ID information</li>
          <li>• Verify submissions appear in your Google Form responses</li>
          <li>• Update field IDs in utils/googleFormUtils.ts if needed</li>
        </ul>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p><strong>Current Test Data:</strong></p>
        <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-x-auto">
          {JSON.stringify(testData, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default GoogleFormTester;
