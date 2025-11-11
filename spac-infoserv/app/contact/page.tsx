'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: '📞',
      title: 'Phone',
      details: '+91 8600020066',
      link: 'tel:+918600020066'
    },
    {
      icon: '📧',
      title: 'Email',
      details: 'Info@spacinfoserv.com',
      link: 'mailto:Info@spacinfoserv.com'
    },
    {
      icon: '🏢',
      title: 'Address',
      details: 'Umang Plaza, Sambhaji Stadium Rd, Sinhasta Nagar, Nashik, Maharashtra 422009',
      link: 'https://maps.google.com/?q=Umang+Plaza+Nashik'
    },
    {
      icon: '🧾',
      title: 'GST Number',
      details: '27AXQPK0569H1Z2',
      link: null
    }
  ];

  const officeHours = [
    { day: 'Monday - Saturday', hours: '9:00 AM – 7:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  const services = [
    'Network Infrastructure Setup',
    'CCTV Installation & Maintenance',
    'Firewall & Security Solutions',
    'Cloud Backup Services',
    'IT Infrastructure Planning',
    'AMC & Support Services',
    'Hardware Procurement',
    'IT Consulting'
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto">
            We're here to assist you with any IT-related requirement — from consultation to installation and ongoing support
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-blue-100"
              >
                <div className="text-5xl mb-4">{info.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                {info.link ? (
                  <a 
                    href={info.link}
                    className="text-blue-600 hover:text-blue-700 font-medium break-words"
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {info.details}
                  </a>
                ) : (
                  <p className="text-gray-700 font-medium">{info.details}</p>
                )}
              </div>
            ))}
          </div>

          {/* Office Hours */}
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white p-8 rounded-2xl shadow-xl mb-16">
            <h3 className="text-3xl font-bold mb-6 text-center">Office Hours</h3>
            <div className="max-w-md mx-auto space-y-4">
              {officeHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                  <span className="font-semibold">{schedule.day}</span>
                  <span className="text-blue-200">{schedule.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Services */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <p className="text-lg text-gray-600 mb-8">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>

              {submitted && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg">
                  <p className="font-semibold">Message sent successfully!</p>
                  <p>We'll get back to you soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl">
                <div className="mb-6">
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="network">Network Solutions</option>
                    <option value="cctv">CCTV Installation</option>
                    <option value="security">Security Solutions</option>
                    <option value="amc">AMC Services</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Services & Info */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">How Can We Help?</h2>
              <p className="text-lg text-gray-600 mb-8">
                Reach out to us for business inquiries, service requests, or partnership opportunities. 
                We're committed to providing prompt and professional assistance.
              </p>

              <div className="bg-white p-8 rounded-2xl shadow-xl mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Services</h3>
                <div className="grid grid-cols-1 gap-3">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Emergency Support</h3>
                <p className="text-blue-100 mb-6">
                  For urgent technical issues or emergency support, please call us directly. 
                  Our team is available 24/7 to assist you.
                </p>
                <a 
                  href="tel:+918600020066"
                  className="inline-block bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
                >
                  Call Now: +91 8600020066
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Social */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Visit Our Office</h2>
            <p className="text-xl text-gray-600">
              We're located in the heart of Nashik, Maharashtra
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-100 to-blue-50 p-8 rounded-2xl shadow-xl mb-12">
            <div className="aspect-video bg-gray-300 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-gray-600 text-lg">
                  Umang Plaza, Sambhaji Stadium Rd<br />
                  Sinhasta Nagar, Nashik, Maharashtra 422009
                </p>
                <a 
                  href="https://maps.google.com/?q=Umang+Plaza+Nashik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Connect With Us</h3>
            <p className="text-lg text-gray-600 mb-8">
              Follow us on social media for updates, tech tips, and industry insights
            </p>
            <div className="flex justify-center space-x-6">
              <a 
                href="#" 
                className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-blue-700 transition-all transform hover:scale-110 shadow-lg"
                aria-label="Facebook"
              >
                f
              </a>
              <a 
                href="#" 
                className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center text-white text-2xl hover:bg-blue-800 transition-all transform hover:scale-110 shadow-lg"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a 
                href="#" 
                className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-110 shadow-lg"
                aria-label="Instagram"
              >
                ig
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
