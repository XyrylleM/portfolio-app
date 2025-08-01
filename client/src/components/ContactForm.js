import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ContactForm = () => {
  // Initialize form state
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    message: '' 
  });
  
  // State for loading/error handling
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  // Initialize navigation hook
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      // Send POST request to backend
      await axios.post('/api/contacts', formData);
      
      // Success actions
      setSuccess(true);
      setIsLoading(false);
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
      
      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/');  // Redirect to home page
      }, 2000);
      
    } catch (err) {
      // Error handling
      setIsLoading(false);
      setError(err.response?.data?.message || 'Error sending message');
      console.error('Submission error:', err);
    }
  };

  return (
    <div className="contact-form">
      <h2>Contact Me</h2>
      
      {success && (
        <div className="alert success">
          ✓ Message sent successfully! Redirecting...
        </div>
      )}
      
      {error && (
        <div className="alert error">
          ⚠ {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          />
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading}
          className={isLoading ? 'loading' : ''}
        >
          {isLoading ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;