import React, { useState } from 'react';

const ValidatedInput = ({ 
  label, 
  name, 
  type = "text", 
  value, 
  onChange, 
  validation, 
  placeholder,
  required = false 
}) => {
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  const validateInput = (inputValue) => {
    if (required && !inputValue.trim()) {
      return 'Este campo é obrigatório';
    }
    
    if (validation && inputValue) {
      return validation(inputValue);
    }
    
    return '';
  };

  const handleBlur = () => {
    setTouched(true);
    const errorMsg = validateInput(value);
    setError(errorMsg);
  };

  const handleChange = (e) => {
    const newValue = e.target.value;
    onChange(e);
    
    if (touched) {
      const errorMsg = validateInput(newValue);
      setError(errorMsg);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
          error && touched
            ? 'border-red-500 focus:ring-red-200'
            : 'border-gray-300 focus:ring-blue-200'
        }`}
      />
      {error && touched && (
        <div className="flex items-center gap-1 mt-1 text-red-500 text-sm">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default ValidatedInput;