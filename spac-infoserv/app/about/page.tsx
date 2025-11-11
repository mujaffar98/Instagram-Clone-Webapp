export default function About() {
  const values = [
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'We maintain transparency and honesty in every client relationship, building trust through ethical practices and open communication.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We constantly evolve to stay ahead in the fast-changing tech industry, embracing new technologies and methodologies.'
    },
    {
      icon: '✅',
      title: 'Commitment',
      description: 'Our team ensures timely, reliable, and high-quality service delivery, standing by our promises and exceeding expectations.'
    },
    {
      icon: '🎯',
      title: 'Customer Success',
      description: 'Your success is our success — we grow together. We measure our achievements by the value we bring to your business.'
    }
  ];

  const expertise = [
    {
      title: 'Network Infrastructure',
      description: 'Design and implementation of robust, scalable network architectures that ensure seamless connectivity and optimal performance.',
      icon: '🌐'
    },
    {
      title: 'CCTV Integration',
      description: 'Advanced surveillance systems with intelligent analytics, remote monitoring, and comprehensive security coverage.',
      icon: '📹'
    },
    {
      title: 'IT Infrastructure',
      description: 'Complete infrastructure planning, deployment, and management from hardware to software solutions.',
      icon: '🖥️'
    },
    {
      title: 'Data Backup & Recovery',
      description: 'Secure cloud-based backup solutions with disaster recovery planning to protect your critical business data.',
      icon: '💾'
    },
    {
      title: 'Cybersecurity',
      description: 'Multi-layered security solutions including firewalls, endpoint protection, and threat detection systems.',
      icon: '🔒'
    },
    {
      title: 'AMC Services',
      description: 'Comprehensive annual maintenance contracts ensuring your systems run smoothly with preventive care and quick support.',
      icon: '🔧'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About SPAC INFOSERV</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto">
            Your Trusted Partner in IT Solutions and Digital Transformation
          </p>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  <strong className="text-blue-600">SPAC INFOSERV</strong> is a <strong>Total IT Solution Provider</strong> delivering 
                  integrated, future-ready services in networking, security, and IT infrastructure management. Founded with a vision 
                  to simplify technology for businesses, we have become a trusted name across Maharashtra and beyond.
                </p>
                <p>
                  Our journey began with a simple yet powerful mission: to empower businesses with technology that works seamlessly, 
                  securely, and efficiently. Today, we serve a diverse clientele ranging from small startups to large enterprises, 
                  educational institutions, and government organizations.
                </p>
                <p>
                  With a highly skilled team led by <strong>Mr. Ganesh Koli</strong>, we bring decades of combined experience in 
                  network setup, CCTV integration, IT infrastructure, data backup, and comprehensive AMC services. Our solutions 
                  are built for performance, security, and scalability — enabling organizations to focus on their core operations 
                  while we manage the technology backbone.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-xl">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">Our Mission</h3>
                  <p className="text-gray-700 leading-relaxed">
                    To deliver secure, innovative, and customized IT solutions that empower businesses to grow confidently 
                    in a digital-first world. We aim to provide end-to-end IT support, ensuring seamless connectivity, 
                    robust security, and sustainable technology growth.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">Our Vision</h3>
                  <p className="text-gray-700 leading-relaxed">
                    To be the most trusted IT partner known for reliability, quality, and innovation — transforming businesses 
                    through advanced technology and exceptional service delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our work and define our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT capabilities backed by years of experience and industry-leading certifications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {expertise.map((item, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-blue-100"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Leadership</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Guided by experienced professionals committed to your success
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-white/20">
            <div className="text-center">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-4xl font-bold mx-auto mb-6">
                GK
              </div>
              <h3 className="text-3xl font-bold mb-2">Mr. Ganesh Koli</h3>
              <p className="text-xl text-blue-200 mb-6">Founder & Managing Director</p>
              <p className="text-lg text-gray-200 leading-relaxed">
                With extensive experience in IT infrastructure and network solutions, Mr. Ganesh Koli leads SPAC INFOSERV 
                with a vision to deliver cutting-edge technology solutions that drive business growth. His expertise in 
                network architecture, security systems, and IT project management has been instrumental in establishing 
                SPAC INFOSERV as a trusted name in the industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600 text-lg">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">300+</div>
              <div className="text-gray-600 text-lg">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-600 text-lg">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600 text-lg">Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
