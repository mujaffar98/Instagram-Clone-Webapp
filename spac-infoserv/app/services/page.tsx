export default function Services() {
  const services = [
    {
      title: 'Network Integration & CCTV Solutions',
      icon: '🌐',
      description: 'We design and implement reliable wired and wireless network infrastructures with end-to-end CCTV security integration. Our team ensures smooth data flow, surveillance coverage, and complete control for secure workplaces and institutions.',
      features: [
        'Enterprise-grade network design and deployment',
        'High-definition CCTV camera installation',
        'Network video recorder (NVR) setup',
        'Remote monitoring and mobile access',
        'Intelligent video analytics',
        'Integration with access control systems'
      ]
    },
    {
      title: 'Wireless Network Solutions',
      icon: '📡',
      description: 'We provide enterprise-grade Wi-Fi networks that ensure seamless connectivity for offices, campuses, and commercial environments. Our solutions include access point setup, bandwidth optimization, and secure guest networks.',
      features: [
        'High-speed Wi-Fi 6 deployment',
        'Mesh network configuration',
        'Guest network isolation',
        'Bandwidth management and QoS',
        'Roaming optimization',
        'Coverage analysis and heat mapping'
      ]
    },
    {
      title: 'Access Control & Video Door Phone',
      icon: '🚪',
      description: 'Protect your premises with advanced access control systems and smart video door phones. We offer solutions for residential, corporate, and industrial spaces to ensure safety and controlled access.',
      features: [
        'Biometric access control systems',
        'RFID card-based entry',
        'Video door phone installation',
        'Visitor management systems',
        'Time and attendance integration',
        'Multi-location access management'
      ]
    },
    {
      title: 'Project Management',
      icon: '📊',
      description: 'Our IT project management experts handle planning, implementation, and monitoring of complex technology rollouts — ensuring timely delivery and cost efficiency.',
      features: [
        'Comprehensive project planning',
        'Resource allocation and scheduling',
        'Risk assessment and mitigation',
        'Vendor coordination',
        'Quality assurance and testing',
        'Documentation and training'
      ]
    },
    {
      title: 'Optical Fiber Network Solutions',
      icon: '💫',
      description: 'We design and deploy high-speed optical fiber networks that guarantee uninterrupted data transmission with minimal loss, ideal for businesses that rely on speed and reliability.',
      features: [
        'Fiber optic cable installation',
        'Single-mode and multi-mode fiber',
        'Fusion splicing and termination',
        'OTDR testing and certification',
        'Fiber to the desk (FTTD)',
        'Long-distance connectivity solutions'
      ]
    },
    {
      title: 'Firewall & Network Security',
      icon: '🛡️',
      description: 'Stay protected with our next-generation firewall solutions, intrusion detection systems, and endpoint protection — designed to prevent cyber threats and secure your digital assets.',
      features: [
        'Next-generation firewall deployment',
        'Intrusion prevention systems (IPS)',
        'VPN configuration and management',
        'DDoS protection',
        'Web filtering and content control',
        'Security audit and compliance'
      ]
    },
    {
      title: 'IT Infrastructure Planning & Support',
      icon: '🖥️',
      description: 'From hardware procurement to network setup, we provide complete IT infrastructure services. Our proactive support minimizes downtime and optimizes system performance.',
      features: [
        'Server installation and configuration',
        'Workstation deployment',
        'Storage solutions (NAS/SAN)',
        'Virtualization setup',
        'Active Directory management',
        'Email server configuration'
      ]
    },
    {
      title: 'Hardware Maintenance & Network Consulting',
      icon: '🔧',
      description: 'Our certified engineers offer regular maintenance and consulting services to ensure your hardware and network systems perform efficiently and remain future-ready.',
      features: [
        'Preventive maintenance schedules',
        'Hardware diagnostics and repair',
        'Network performance optimization',
        'Capacity planning',
        'Technology upgrade consulting',
        'Vendor management'
      ]
    },
    {
      title: 'Cloud & Data Backup Solutions',
      icon: '☁️',
      description: 'We safeguard your business data through cloud-based backup, disaster recovery, and secure data migration services — accessible anytime, anywhere.',
      features: [
        'Automated cloud backup',
        'Disaster recovery planning',
        'Data migration services',
        'Hybrid cloud solutions',
        'Ransomware protection',
        'Compliance and data retention'
      ]
    },
    {
      title: 'AMC & IT Outsourcing',
      icon: '📋',
      description: 'Our Annual Maintenance Contracts (AMC) offer consistent technical support, preventive maintenance, and quick resolutions. With our IT outsourcing services, you can focus on your core business while we manage your technology ecosystem.',
      features: [
        'Comprehensive AMC packages',
        'On-site and remote support',
        'Priority response times',
        'Regular system health checks',
        'Software updates and patches',
        'Dedicated account manager'
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto">
            Comprehensive IT Solutions Tailored to Your Business Needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Complete IT Infrastructure Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From network design to security implementation, we provide end-to-end IT services that keep your business running smoothly and securely.
            </p>
          </div>

          <div className="space-y-12">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 lg:p-10">
                  <div className="lg:col-span-1">
                    <div className="text-6xl mb-4">{service.icon}</div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">{service.description}</p>
                  </div>
                  <div className="lg:col-span-2">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">Key Features:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We deliver more than just IT services — we provide peace of mind and business continuity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Rapid Response</h3>
              <p className="text-gray-600 leading-relaxed">
                Our team responds quickly to your needs with 24/7 support and minimal downtime guarantees.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Customized Solutions</h3>
              <p className="text-gray-600 leading-relaxed">
                Every business is unique. We tailor our services to match your specific requirements and budget.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Certified Experts</h3>
              <p className="text-gray-600 leading-relaxed">
                Our engineers hold industry certifications and stay updated with the latest technologies.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Cost-Effective</h3>
              <p className="text-gray-600 leading-relaxed">
                We optimize your IT spending with scalable solutions that grow with your business.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
              <div className="text-5xl mb-4">🔐</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Security First</h3>
              <p className="text-gray-600 leading-relaxed">
                We implement multi-layered security measures to protect your data and infrastructure.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
              <div className="text-5xl mb-4">📈</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Scalable Growth</h3>
              <p className="text-gray-600 leading-relaxed">
                Our solutions are designed to scale seamlessly as your business expands.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Upgrade Your IT Infrastructure?
          </h2>
          <p className="text-xl mb-10 text-blue-100 max-w-3xl mx-auto">
            Let's discuss how our services can help your business achieve its technology goals
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-white text-blue-900 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg text-lg"
          >
            Get a Free Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
