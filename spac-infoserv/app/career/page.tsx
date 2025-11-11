'use client';

import { useState } from 'react';

export default function Career() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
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

  const benefits = [
    {
      icon: '💻',
      title: 'Modern Technologies',
      description: 'Work with cutting-edge technologies and innovative projects that challenge and inspire you.'
    },
    {
      icon: '📚',
      title: 'Continuous Learning',
      description: 'Access to training programs, certifications, and skill enhancement opportunities to grow your career.'
    },
    {
      icon: '🤝',
      title: 'Supportive Culture',
      description: 'Inclusive workplace culture that values collaboration, creativity, and mutual respect.'
    },
    {
      icon: '🏆',
      title: 'Recognition & Growth',
      description: 'Your contributions are recognized and rewarded with clear career advancement paths.'
    },
    {
      icon: '⚖️',
      title: 'Work-Life Balance',
      description: 'Flexible working arrangements and policies that support your personal and professional life.'
    },
    {
      icon: '💰',
      title: 'Competitive Benefits',
      description: 'Attractive compensation packages with health benefits and performance incentives.'
    }
  ];

  const positions = [
    {
      title: 'Network Engineer',
      description: 'Design, implement, and maintain network infrastructure for enterprise clients.',
      requirements: ['CCNA/CCNP certification', '3+ years experience', 'Strong troubleshooting skills']
    },
    {
      title: 'IT Support Specialist',
      description: 'Provide technical support and maintenance services to clients.',
      requirements: ['CompTIA A+ or equivalent', '2+ years experience', 'Excellent communication skills']
    },
    {
      title: 'System Administrator',
      description: 'Manage servers, storage systems, and virtualization infrastructure.',
      requirements: ['Windows/Linux expertise', '3+ years experience', 'Active Directory knowledge']
    },
    {
      title: 'Cloud & Security Manager',
      description: 'Oversee cloud infrastructure and implement security solutions.',
      requirements: ['Cloud certifications (AWS/Azure)', '5+ years experience', 'Security expertise']
    },
    {
      title: 'Sales & Marketing Executive',
      description: 'Drive business growth through client acquisition and relationship management.',
      requirements: ['IT industry experience', 'Strong communication', 'Target-oriented mindset']
    },
    {
      title: 'CCTV Installation Technician',
      description: 'Install and configure surveillance systems for various clients.',
      requirements: ['Technical diploma', '2+ years experience', 'Knowledge of IP cameras']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto">
            Build Your Career with SPAC INFOSERV - Where Innovation Meets Opportunity
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Work With Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At SPAC INFOSERV, we believe that our strength lies in our people. We're always looking for passionate, 
              talented, and driven professionals who are ready to take on challenges and grow with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-blue-100"
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Positions */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Available Positions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We regularly hire for various positions across different departments. Find the role that matches your skills and aspirations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {positions.map((position, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{position.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{position.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Requirements:</h4>
                  <ul className="space-y-1">
                    {position.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span className="text-gray-600">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Apply Now
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and submit your resume. Our HR team will reach out if your profile matches current openings.
            </p>
          </div>

          {submitted && (
            <div className="mb-8 bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg">
              <p className="font-semibold">Thank you for your application!</p>
              <p>We have received your details and will contact you soon.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-blue-50 to-white p-8 md:p-10 rounded-2xl shadow-xl border border-blue-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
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
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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

              <div>
                <label htmlFor="position" className="block text-gray-700 font-semibold mb-2">
                  Position Applied For *
                </label>
                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Position</option>
                  <option value="network-engineer">Network Engineer</option>
                  <option value="it-support">IT Support Specialist</option>
                  <option value="system-admin">System Administrator</option>
                  <option value="cloud-security">Cloud & Security Manager</option>
                  <option value="sales-marketing">Sales & Marketing Executive</option>
                  <option value="cctv-technician">CCTV Installation Technician</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="experience" className="block text-gray-700 font-semibold mb-2">
                Years of Experience *
              </label>
              <input
                type="text"
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 3 years"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                Cover Letter / Additional Information
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Tell us about yourself, your skills, and why you want to join SPAC INFOSERV..."
              ></textarea>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Upload Resume *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <div className="text-4xl mb-2">📄</div>
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PDF, DOC, DOCX (Max 5MB)</p>
                <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              Submit Application
            </button>
          </form>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Culture
          </h2>
          <p className="text-xl mb-10 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            At SPAC INFOSERV, we foster an environment where innovation thrives, ideas are valued, and every team member 
            has the opportunity to make a meaningful impact. We believe in empowering our employees to reach their full 
            potential while maintaining a healthy work-life balance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-2">Mission-Driven</h3>
              <p className="text-blue-100">Work on projects that make a real difference</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-2xl font-bold mb-2">Innovation First</h3>
              <p className="text-blue-100">Encouraged to think creatively and challenge norms</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-2xl font-bold mb-2">Team Spirit</h3>
              <p className="text-blue-100">Collaborative environment with supportive colleagues</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
