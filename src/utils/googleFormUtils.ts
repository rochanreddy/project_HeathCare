// Utility functions for Google Form integration

export interface GoogleFormField {
  id: string;
  label: string;
  type: string;
}

/**
 * Get the correct Google Form field IDs for the appointment form
 * ✅ ALL FIELD IDs ARE NOW CORRECT AND UNIQUE
 */
export const getAppointmentFormFieldIds = () => {
  // ✅ COMPLETE FIELD ID MAPPING - ALL FIELDS SHOULD WORK NOW
  return {
    patientName: 'entry.922210829',      // Patient Name
    age: 'entry.919364056',              // Age
    phone: 'entry.344387088',            // Phone Number
    email: 'entry.3762131',              // Email
    service: 'entry.1608345740',         // Select Service
    location: 'entry.1371452862',        // Home Address
    preferredDate: 'entry.1080168510',   // Preferred Date (main date field)
    preferredTime: 'entry.1818387275',   // Preferred Time (time field)
    notes: 'entry.1490118846_sentinel',  // Additional Notes ✅ CORRECT ID
  };
};

/**
 * Submit form data to Google Form
 */
export const submitToGoogleForm = async (formData: Record<string, string>, fieldIds: Record<string, string>) => {
  const formDataToSubmit = new FormData();
  
  // Debug: Log what we're trying to submit
  console.log('🔍 Submitting form data:', formData);
  console.log('🔍 Using field IDs:', fieldIds);
  
  // Map form data to Google Form field IDs
  Object.entries(fieldIds).forEach(([fieldName, fieldId]) => {
    if (formData[fieldName]) {
      formDataToSubmit.append(fieldId, formData[fieldName]);
      console.log(`✅ Mapping ${fieldName}: "${formData[fieldName]}" to ${fieldId}`);
    } else {
      console.log(`⚠️  Skipping ${fieldName} - no value provided`);
    }
  });

  // Debug: Log the final FormData
  console.log('📋 Final FormData entries:');
  for (let [key, value] of formDataToSubmit.entries()) {
    console.log(`   ${key}: ${value}`);
  }

  try {
    console.log('🚀 Submitting to Google Form...');
    
    // Submit to Google Form
    const response = await fetch('https://docs.google.com/forms/d/e/1FAIpQLSdHZMRC_MLAD0OG9yLfKBMnqqGEjmZE9coe9i-FrTFEFznaHw/formResponse', {
      method: 'POST',
      body: formDataToSubmit,
      mode: 'no-cors', // Required for Google Forms
    });

    console.log('✅ Form submission completed');
    console.log('📝 Check your Google Form responses tab for new submissions');
    console.log('⚠️  Note: Due to CORS, we cannot read the response');
    
    return response;
  } catch (error) {
    console.error('❌ Error submitting to Google Form:', error);
    throw error;
  }
};

/**
 * Alternative approach: Open Google Form with pre-filled data
 */
export const openGoogleFormWithPrefilledData = (formData: Record<string, string>, fieldIds: Record<string, string>) => {
  const baseUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdHZMRC_MLAD0OG9yLfKBMnqqGEjmZE9coe9i-FrTFEFznaHw/viewform';
  
  const params = new URLSearchParams();
  Object.entries(fieldIds).forEach(([fieldName, fieldId]) => {
    if (formData[fieldName]) {
      params.append(fieldId, formData[fieldName]);
    }
  });

  const url = `${baseUrl}?${params.toString()}&usp=pp_url`;
  window.open(url, '_blank');
};

/**
 * Test function to verify Google Form submission
 * Run this in browser console to test individual field submission
 */
export const testGoogleFormSubmission = async (fieldName: string, value: string) => {
  const fieldIds = getAppointmentFormFieldIds();
  const fieldId = fieldIds[fieldName as keyof typeof fieldIds];
  
  if (!fieldId) {
    console.error(`❌ Field ID not found for: ${fieldName}`);
    return;
  }
  
  console.log(`🧪 Testing submission for ${fieldName}:`);
  console.log(`   Field ID: ${fieldId}`);
  console.log(`   Value: ${value}`);
  
  const testData = { [fieldName]: value };
  
  try {
    const response = await submitToGoogleForm(testData, fieldIds);
    console.log('✅ Test submission completed');
    console.log('📝 Check your Google Form responses tab');
    return response;
  } catch (error) {
    console.error('❌ Test submission failed:', error);
    throw error;
  }
};

/**
 * Test all fields with sample data
 */
export const testAllFields = async () => {
  console.log('🧪 Testing all fields with sample data...');
  
  const testData = {
    patientName: 'Test User',
    age: '25',
    phone: '+1234567890',
    email: 'test@example.com',
    service: 'General Consultation',
    location: '123 Test Street',
    preferredDate: '2024-01-15',
    preferredTime: '10:00 AM',
    notes: 'This is a test appointment'
  };
  
  try {
    const response = await submitToGoogleForm(testData, getAppointmentFormFieldIds());
    console.log('✅ All fields test completed');
    console.log('📝 Check your Google Form responses tab');
    return response;
  } catch (error) {
    console.error('❌ All fields test failed:', error);
    throw error;
  }
};
