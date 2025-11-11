import Link from 'next/link';

export default function Home() {
  const partners = [
    'Logitech', 'Microsoft', 'Quick Heal', 'NP AV', 'TP-Link', 'Western Digital',
    'Acer', 'Intel', 'HP', 'Lenovo', 'Dell', 'Asus', 'Artis', 'Hikvision',
    'Emerson', 'CP Plus', 'Cisco', 'Aruba', 'APC', 'eSSL', 'Honeywell',
    'Fortinet', 'Epson', 'Siemens', 'Ruckus', 'D-Link', 'Canon'
  ];

  const features = [
    {
      icon: '🔒',
      title: 'Trusted Expertise',
      description: 'Decades of combined experience in IT infrastructure and network security, delivering solutions you can rely on.'
    },
    {
      icon: '⚙️',
      title: 'Comprehensive Solutions',
      description: 'One-stop provider for networking, hardware, security, and maintenance - everything your business needs under one roof.'
    },
    {
      icon: '💡',
      title: 'Innovation at Core',
      description: 'We use advanced technologies like cloud computing, fiber optics, and AI-based analytics to keep you ahead.'
    },
    {
      icon: '🕒',
      title: '24/7 Support',
      description: 'Our technical experts ensure minimal downtime and maximum efficiency with round-the-clock support.'
    },
    {
      icon: '🌐',
      title: 'Client-Centric Approach',
      description: 'Tailored solutions that align with your business goals, ensuring your success is our priority.'
    },
    {
      icon: '🚀',
      title: 'Scalable Technology',
      description: 'Future-ready solutions that grow with your business, from small offices to large enterprises.'
    }
  ];

  const services = [
    {
      title: 'Network Integration',
      description: 'Enterprise-grade wired and wireless network infrastructure with seamless connectivity and optimal performance.',
      icon: '🌐'
    },
    {
      title: 'CCTV Surveillance',
      description: 'Advanced security camera systems with HD recording, remote monitoring, and intelligent analytics.',
      icon: '📹'
    },
    {
      title: 'Firewall & Security',
      description: 'Next-generation firewall solutions and endpoint protection to safeguard your digital assets.',
      icon: '🛡️'
    },
    {
      title: 'Cloud Solutions',
      description: 'Secure cloud backup, disaster recovery, and data migration services accessible anytime, anywhere.',
      icon: '☁️'
    },
    {
      title: 'IT Infrastructure',
      description: 'Complete IT infrastructure planning, implementation, and support for optimal system performance.',
      icon: '🖥️'
    },
    {
      title: 'AMC Services',
      description: 'Annual maintenance contracts with preventive maintenance, quick resolutions, and consistent support.',
      icon: '🔧'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Welcome to <span className="text-blue-300">SPAC INFOSERV</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-blue-100 font-semibold">
              Total IT Solution Provider
            </p>
            <p className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed">
              At SPAC INFOSERV, we empower businesses with reliable, secure, and innovative IT solutions 
              that build a smarter tomorrow. Based in Nashik, Maharashtra, we specialize in network infrastructure, 
              CCTV surveillance, data security, and IT support designed to meet the modern digital landscape.
            </p>
            <p className="text-base md:text-lg mb-10 text-gray-300 leading-relaxed max-w-3xl mx-auto">
              With a strong foundation in technology integration and infrastructure development, SPAC INFOSERV 
              ensures your systems run seamlessly — from small offices to large enterprises. Our mission is to 
              bridge the gap between technology and business by offering scalable, cost-effective, and futuristic IT services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services" className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg">
                Explore Our Services
              </Link>
              <Link href="/contact" className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-all transform hover:scale-105 shadow-lg border-2 border-blue-500">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose SPAC INFOSERV
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine expertise, innovation, and dedication to deliver IT solutions that transform your business operations and drive growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-blue-100"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT solutions tailored to meet your business needs, from infrastructure to security and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services" className="inline-block bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg text-lg">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Partners Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Technology Partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are proud to collaborate with world-leading technology brands to deliver excellence through cutting-edge technology.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center border border-gray-200"
              >
                <span className="text-gray-700 font-semibold text-center">{partner}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-600 mt-12 text-lg">
            ...and many more industry-leading partners
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your IT Infrastructure?
          </h2>
          <p className="text-xl mb-10 text-blue-100 max-w-3xl mx-auto">
            Let's discuss how SPAC INFOSERV can help your business achieve its technology goals with our comprehensive IT solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-blue-900 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg text-lg">
              Contact Us Today
            </Link>
            <Link href="/about" className="bg-blue-700 text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-all transform hover:scale-105 shadow-lg border-2 border-blue-500 text-lg">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
