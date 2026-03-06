import { useState } from 'react'
import './App.css'

const HospitalHome = () => {
  return (
    <div className="hospital-home">
      <header className="hospital-header">
        <div className="hospital-logo">
          <h1>🏥 City General Hospital</h1>
        </div>
        <nav className="hospital-nav">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#register" className="nav-link">Register</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <h2>Your Health, Our Priority</h2>
          <p>Providing quality healthcare services with compassion and excellence for over 50 years.</p>
          <button className="emergency-btn">🚨 Emergency: 911</button>
        </div>
      </section>

      <section className="services-section" id="services">
        <h3>Our Services</h3>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🏥</div>
            <h4>Emergency Care</h4>
            <p>24/7 emergency medical services</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🩺</div>
            <h4>General Medicine</h4>
            <p>Comprehensive primary care</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔬</div>
            <h4>Laboratory</h4>
            <p>Advanced diagnostic testing</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💊</div>
            <h4>Pharmacy</h4>
            <p>Prescription and over-the-counter medications</p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <div className="info-card">
          <h3>Working Hours</h3>
          <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
          <p>Saturday: 9:00 AM - 6:00 PM</p>
          <p>Sunday: 10:00 AM - 4:00 PM</p>
        </div>
        <div className="info-card">
          <h3>Contact Us</h3>
          <p>📞 Phone: (555) 123-4567</p>
          <p>📧 Email: info@cityhospital.com</p>
          <p>📍 Address: 123 Healthcare Ave</p>
        </div>
      </section>
    </div>
  );
};

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    medicalHistory: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      console.log('Registration submitted:', formData);
    } else {
      setErrors(newErrors);
    }
  };

  if (submitted) {
    return (
      <div className="registration-success">
        <div className="success-card">
          <h2>✅ Registration Successful!</h2>
          <p>Thank you for registering with City General Hospital.</p>
          <p>We will contact you soon to confirm your appointment.</p>
          <button onClick={() => {
            setSubmitted(false);
            setFormData({
              firstName: '',
              lastName: '',
              email: '',
              phone: '',
              dateOfBirth: '',
              address: '',
              emergencyContact: '',
              emergencyPhone: '',
              medicalHistory: ''
            });
          }} className="new-registration-btn">
            Register Another Patient
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="registration-form" id="register">
      <div className="form-container">
        <h2>Patient Registration</h2>
        <p>Please fill out the form below to register as a patient.</p>

        <form onSubmit={handleSubmit} className="patient-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? 'error' : ''}
              />
              {errors.firstName && <span className="error">{errors.firstName}</span>}
            </div>
            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={errors.lastName ? 'error' : ''}
              />
              {errors.lastName && <span className="error">{errors.lastName}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className={errors.dateOfBirth ? 'error' : ''}
            />
            {errors.dateOfBirth && <span className="error">{errors.dateOfBirth}</span>}
          </div>

          <div className="form-group">
            <label>Address *</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={errors.address ? 'error' : ''}
              rows="3"
            />
            {errors.address && <span className="error">{errors.address}</span>}
          </div>

          <h3>Emergency Contact</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Contact Name</label>
              <input
                type="text"
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Contact Phone</label>
              <input
                type="tel"
                name="emergencyPhone"
                value={formData.emergencyPhone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Medical History (Optional)</label>
            <textarea
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleChange}
              placeholder="Please describe any existing medical conditions, allergies, or medications..."
              rows="4"
            />
          </div>

          <button type="submit" className="submit-btn">Submit Registration</button>
        </form>
      </div>
    </div>
  );
};

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="App">
      <header className="app-header">
        <nav className="app-nav">
          <button
            onClick={() => setCurrentView('home')}
            className={currentView === 'home' ? 'active' : ''}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentView('register')}
            className={currentView === 'register' ? 'active' : ''}
          >
            Register
          </button>
        </nav>
      </header>

      <main>
        {currentView === 'home' && <HospitalHome />}
        {currentView === 'register' && <RegistrationForm />}
      </main>
    </div>
  );
}

export default App
