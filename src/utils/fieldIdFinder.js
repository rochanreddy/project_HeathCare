// Google Form Field ID Finder
// Copy and paste this code into your browser console when viewing the Google Form

(function() {
  console.log('🔍 Google Form Field ID Finder Started');
  console.log('=====================================');
  
  // Find all form fields
  const inputs = document.querySelectorAll('input, select, textarea');
  const fields = [];
  
  inputs.forEach((input, index) => {
    const name = input.getAttribute('name');
    const id = input.getAttribute('id');
    const type = input.getAttribute('type') || input.tagName.toLowerCase();
    const placeholder = input.getAttribute('placeholder') || '';
    const label = input.closest('div')?.querySelector('label')?.textContent?.trim() || '';
    
    if (name && name.startsWith('entry.')) {
      fields.push({
        index: index + 1,
        name: name,
        id: id,
        type: type,
        placeholder: placeholder,
        label: label,
        element: input
      });
    }
  });
  
  // Display found fields
  console.log(`Found ${fields.length} form fields:`);
  console.table(fields);
  
  // Highlight fields on the page
  fields.forEach((field, index) => {
    if (field.element) {
      field.element.style.border = '3px solid #ff6b6b';
      field.element.style.backgroundColor = '#ffeaa7';
      
      // Add a label above the field
      const label = document.createElement('div');
      label.textContent = `Field ${index + 1}: ${field.name}`;
      label.style.cssText = `
        position: absolute;
        background: #ff6b6b;
        color: white;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 12px;
        font-weight: bold;
        z-index: 10000;
        transform: translateY(-25px);
      `;
      
      const rect = field.element.getBoundingClientRect();
      label.style.left = rect.left + 'px';
      label.style.top = rect.top + 'px';
      
      document.body.appendChild(label);
    }
  });
  
  // Create a summary
  console.log('\n📋 FIELD ID SUMMARY:');
  console.log('====================');
  fields.forEach((field, index) => {
    console.log(`${index + 1}. ${field.name} (${field.type})`);
    if (field.label) console.log(`   Label: ${field.label}`);
    if (field.placeholder) console.log(`   Placeholder: ${field.placeholder}`);
    console.log('');
  });
  
  // Create the mapping object
  console.log('🎯 COPY THIS MAPPING:');
  console.log('=====================');
  console.log('export const getAppointmentFormFieldIds = () => {');
  console.log('  return {');
  
  const fieldNames = [
    'patientName',
    'age', 
    'phone',
    'email',
    'service',
    'location',
    'preferredDate',
    'preferredTime',
    'notes'
  ];
  
  fields.forEach((field, index) => {
    const fieldName = fieldNames[index] || `field${index + 1}`;
    console.log(`    ${fieldName}: '${field.name}', // ${field.label || field.type}`);
  });
  
  console.log('  };');
  console.log('};');
  
  // Add click handler to show field info
  document.addEventListener('click', function(e) {
    if (e.target.matches('input, select, textarea')) {
      const name = e.target.getAttribute('name');
      if (name && name.startsWith('entry.')) {
        console.log(`📍 Clicked field: ${name}`);
        console.log('Field details:', e.target);
      }
    }
  });
  
  console.log('\n✅ Field ID Finder Complete!');
  console.log('💡 Click on any highlighted field to see its details');
  console.log('📋 Copy the mapping above to your googleFormUtils.ts file');
  
})();
