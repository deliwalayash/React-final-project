import React from 'react';

const Footer = () => {
  return (
    // Outer container for the footer. Uses dark background, text-white, and padding.
    <footer className="bg-dark text-white pt-4 pb-5">
      <div className="container">
        <div className="row">

          {/* Column 1: Company Links */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold">Company</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">About Us</a></li>
              <li><a href="#" className="text-white text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-white text-decoration-none">Press</a></li>
            </ul>
          </div>

          {/* Column 2: Support Links */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold">Support</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Help Center</a></li>
              <li><a href="#" className="text-white text-decoration-none">Terms of Use</a></li>
              <li><a href="#" className="text-white text-decoration-none">Privacy</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Account</a></li>
              <li><a href="#" className="text-white text-decoration-none">Ways to Watch</a></li>
              <li><a href="#" className="text-white text-decoration-none">Corporate Information</a></li>
              <li><a href="#" className="text-white text-decoration-none">Only on Netflix</a></li>
            </ul>
          </div>

          {/* Column 4: Contact/Legal/Social */}
          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold">Contact</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Contact Us</a></li>
              <li><a href="#" className="text-white text-decoration-none">Legal Notices</a></li>
              <li><a href="#" className="text-white text-decoration-none">Cookie Preferences</a></li>
            </ul>
          </div>

        </div>

        {/* Optional: Add a Copyright and language selector section */}
        <hr className="my-4 border-secondary" />
        <div className="d-flex justify-content-between pt-2">
          <p className="mb-0 text-secondary">&copy; {new Date().getFullYear()} Netflix, Inc.</p>
          <select className="form-select w-auto bg-dark text-white border-secondary">
            <option>English</option>
            <option>Español</option>
          </select>
        </div>

      </div>
    </footer>
  );
};

export default Footer;