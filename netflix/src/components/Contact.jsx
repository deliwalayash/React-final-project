import React, { useState } from 'react';


const Contact= () => {
  // State to manage form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend API here.
    console.log('Form Submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="contact-page-container">
      {/* Replace with your actual Header component */}
    
      {/* --- */}

      <main className="contact-content">
        <h1 className="contact-page-title">✉️ Get In **Touch**</h1>
        
        <section className="contact-info">
          <h2>Need Assistance?</h2>
          <p>
            Whether you have a question about our API, need technical support, or want to discuss a partnership, our team is ready to help.
          </p>
          <div className="info-details">
            <p>📍 Address: 123 Stream St, Hollywood, CA 90028</p>
            <p>📧 Email: support@netflixclone.com</p>
            <p>📞 Phone: (555) 123-4567</p>
          </div>
        </section>

        <section className="contact-form-section">
          <h2>Send Us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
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
              <label htmlFor="email">Your Email</label>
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
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </section>
      </main>

      {/* Simple Footer Section */}
      <footer className="footer-placeholder">
        <p>© 2025 Netflix Clone. All Rights Reserved. Built with React.</p>
      </footer>
    </div>
  );
};

export default Contact;