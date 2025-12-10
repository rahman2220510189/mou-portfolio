import React, { useState, useEffect,  } from 'react';
import { Moon, Sun, Menu, X, Mail, MapPin, Download, ExternalLink, Github, Linkedin, ChevronLeft, ChevronRight, Code, Palette, Zap, Award } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [toastMessage, setToastMessage] = useState('');

  // Skills data with progress
  const skills = [
    { name: 'HTML5', level: 95, icon: 'HTML', color: 'from-orange-500 to-red-500' },
    { name: 'CSS3', level: 90, icon: 'CSS', color: 'from-blue-500 to-cyan-500' },
    { name: 'Python', level: 85, icon: 'Py', color: 'from-yellow-500 to-blue-500' },
    { name: 'MySQL', level: 80, icon: 'SQL', color: 'from-purple-500 to-pink-500' },
    { name: 'React.js', level: 88, icon: 'React', color: 'from-cyan-400 to-blue-500' },
    { name: 'Node.js', level: 82, icon: 'Node', color: 'from-green-500 to-emerald-600' },
    { name: 'JavaScript', level: 87, icon: 'JS', color: 'from-yellow-400 to-orange-500' },
    { name: 'Tailwind CSS', level: 90, icon: 'TW', color: 'from-teal-400 to-cyan-500' }
  ];

  // Projects data
  const projects = [
    {
      title: 'Biomedical Text Classification',
      description: 'Advanced ML model for classifying biomedical research papers using NLP techniques and deep learning algorithms.',
      problem: 'Manual classification of biomedical texts is time-consuming and error-prone, creating bottlenecks in research.',
      research: 'Implemented BERT-based transformer models with 94% accuracy on PubMed dataset.',
      tools: ['Python', 'TensorFlow', 'BERT', 'scikit-learn', 'Pandas'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      title: 'Compiler Design Project',
      description: 'Custom-built compiler with lexical analysis, parsing, and code generation for a subset of C language.',
      problem: 'Understanding compiler internals through practical implementation of all compilation phases.',
      research: 'Implemented LL(1) parser with symbol table management and intermediate code generation.',
      tools: ['C++', 'Flex', 'Bison', 'LLVM', 'CMake'],
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=400&fit=crop',
      github: 'https://github.com',
      demo: null
    },
    {
      title: 'Satellite Image Classification',
      description: 'Deep learning system for classifying satellite geospatial images for urban planning and environmental monitoring.',
      problem: 'Manual analysis of satellite imagery is inefficient for large-scale land use classification.',
      research: 'Utilized CNN architectures achieving 91% accuracy on multi-class land cover classification.',
      tools: ['Python', 'PyTorch', 'OpenCV', 'GDAL', 'NumPy'],
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600&h=400&fit=crop',
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Interactive dashboard with real-time data visualization, filters, and CSV export functionality.',
      problem: 'Business teams needed intuitive tools to analyze complex datasets without technical expertise.',
      research: 'Built responsive dashboard with Chart.js and React, supporting 10K+ data points.',
      tools: ['React', 'Chart.js', 'Node.js', 'MongoDB', 'Express'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  ];

  // Certificates data
  const certificates = [
    {
      title: "Dean's Award",
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop',
      description: "Awarded the Dean's Award for outstanding academic performance and excellence in leadership, demonstrating dedication, discipline, and consistent high achievement."
    },
    {
      title: 'Debate Competition Winner',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop',
      description: 'Recognized for exceptional skills in public speaking and critical thinking through successful participation in inter-college debate competitions.'
    },
    {
      title: 'AWS Machine Learning',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      description: 'Completed AWS Machine Learning certification, demonstrating proficiency in cloud-based ML services and deployment strategies.'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: 'Dr. Sarah Ahmed',
      role: 'Professor, DIU',
      text: 'Mou consistently demonstrates exceptional technical skills and creative problem-solving abilities. Her dedication to learning and innovation is truly remarkable.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      name: 'Rahul Sharma',
      role: 'Team Lead, Tech Solutions',
      text: 'Working with Mou has been a pleasure. She brings fresh perspectives to every project and her attention to detail is outstanding.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      name: 'Ayesha Khan',
      role: 'Senior Developer',
      text: 'Mou\'s ability to quickly grasp complex concepts and translate them into elegant solutions makes her an invaluable team member.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
  ];

  // Services data
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Web Development',
      description: 'Building responsive, performant web applications using modern frameworks like React, Next.js, and Node.js.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'UI/UX Design',
      description: 'Creating beautiful, user-centered interfaces with attention to accessibility and delightful micro-interactions.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Optimizing web applications for speed, SEO, and scalability to deliver exceptional user experiences.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Machine Learning',
      description: 'Developing intelligent systems using Python, TensorFlow, and modern ML frameworks for data-driven solutions.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  // Toast notification
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Copy email to clipboard
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('mou2205101717@diu.edu.bd');
      showToast('✅ Email copied to clipboard!');
    } catch {
      showToast('⚠️ Failed to copy email.');
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
       await fetch('https://mou-server-2.onrender.com//api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      showToast('✅ Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch  {
      showToast('⚠️ Failed to send message. Please try again.');
    }
  };

  // Download CV
  const downloadCV = () => {
    showToast('📄 CV download starting...');
    const link = document.createElement('a');
    link.href = '/lab.pdf'; 
    link.download = 'lab.pdf';
    link.click()

   
  };

  // Testimonial navigation
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'services', 'projects', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${darkMode ? 'dark' : ''} transition-colors duration-300`}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 text-slate-900 dark:text-slate-100">
        
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MOU.
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex space-x-1">
                {['home', 'about', 'skills', 'services', 'projects', 'testimonials', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-4 py-2 rounded-lg capitalize transition-all ${
                      activeSection === item
                        ? 'bg-blue-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Dark Mode Toggle & Mobile Menu */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:scale-110 transition-transform"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 space-y-2">
                {['home', 'about', 'skills', 'services', 'projects', 'testimonials', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-4 py-2 rounded-lg capitalize hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="text-blue-600 dark:text-blue-400 font-bold tracking-wider">Hi, I'm</div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Mosrefa Akter <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Mou</span>
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                  I design and build beautiful, usable web experiences — focused on performance, accessibility and delightful micro-interactions.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => scrollToSection('projects')}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all"
                  >
                    See Projects
                  </button>
                  <button
                    onClick={copyEmail}
                    className="px-6 py-3 border-2 border-slate-300 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                  >
                    Copy Email
                  </button>
                  <button
                    onClick={downloadCV}
                    className="px-6 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download CV
                  </button>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-white dark:border-slate-700 shadow-2xl">
                    <img
                      src="p.jpg"
                      alt="Mosrefa Akter Mou"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-20 blur-2xl"></div>
                  <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full opacity-20 blur-2xl"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-8">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4 text-slate-600 dark:text-slate-400">
                <p>
                  I'm Mou — a frontend developer who loves crafting interfaces that feel fast and human. I enjoy animation, component design, and learning backend basics so my UIs can scale.
                </p>
                <p>
                  With a strong foundation in computer science and hands-on experience in machine learning, web development, and system design, I bring both technical expertise and creative vision to every project.
                </p>
                <p>
                  My passion lies in creating seamless user experiences while maintaining clean, efficient code. I believe in continuous learning and staying updated with the latest technologies and best practices.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-700 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">10+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Projects Completed</div>
                </div>
                <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-slate-800 dark:to-slate-700 rounded-xl">
                  <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">3+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Years Experience</div>
                </div>
                <div className="p-6 bg-gradient-to-br from-pink-50 to-pink-100 dark:from-slate-800 dark:to-slate-700 rounded-xl">
                  <div className="text-3xl font-bold text-pink-600 dark:text-pink-400 mb-2">5+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Certifications</div>
                </div>
                <div className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-slate-800 dark:to-slate-700 rounded-xl">
                  <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">100%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12">Core Skills</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 bg-gradient-to-r ${skill.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                        {skill.icon}
                      </div>
                      <span className="font-semibold text-lg">{skill.name}</span>
                    </div>
                    <span className="text-2xl font-bold text-slate-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12">Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <div key={index} className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl hover:shadow-2xl transition-all group">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-4">Projects</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-12">Selected work showcasing my expertise in development and design</p>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{project.description}</p>
                    
                    <div className="space-y-2">
                      <div>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">Problem:</span>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{project.problem}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-purple-600 dark:text-purple-400">Research:</span>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{project.research}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white rounded-lg hover:scale-105 transition-transform"
                        >
                          <Github className="w-4 h-4" />
                          Code
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:scale-105 transition-transform"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">Testimonials</h2>
            <div className="relative">
              <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 shadow-xl">
                <div className="flex flex-col items-center text-center space-y-6">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white dark:border-slate-700"
                  />
                  <p className="text-lg italic text-slate-600 dark:text-slate-400">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div>
                    <div className="font-bold text-xl">{testimonials[currentTestimonial].name}</div>
                    <div className="text-slate-500 dark:text-slate-400">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
              </div>

              <button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-3 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:scale-110 transition-transform"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-3 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:scale-110 transition-transform"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial
                      ? 'bg-blue-600 w-8'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-4">Achievements & Certificates</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-12">Click any certificate to view details</p>
            <div className="grid md:grid-cols-3 gap-6">
              {certificates.map((cert, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setSelectedCert(cert);
                    setModalOpen(true);
                  }}
                  className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-center">{cert.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Contact Me</h2>
                <p className="text-slate-600 dark:text-slate-400">
                  If you'd like to work together or ask a question, send a message below — I usually reply within a few days.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <div className="text-slate-600 dark:text-slate-400">mou2205101717@diu.edu.bd</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="font-semibold">Location</div>
                      <div className="text-slate-600 dark:text-slate-400">Dhaka, Bangladesh</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <a href="https://github.com/Masrifa-Mou" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:scale-110 transition-transform">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="https://www.linkedin.com/in/masrifa-mou-14a40334b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:scale-110 transition-transform">
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Write your message..."
                  rows="6"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all"
                  >
                    Send Message
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ name: '', email: '', subject: '', message: '' })}
                    className="px-6 py-3 border-2 border-slate-300 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 bg-slate-900 text-white text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-slate-400">© {new Date().getFullYear()} Mosrefa Akter Mou — All rights reserved.</p>
          </div>
        </footer>

        {/* Certificate Modal */}
        {modalOpen && selectedCert && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
            <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-2xl font-bold mb-4">{selectedCert.title}</h3>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <p className="text-slate-600 dark:text-slate-400">{selectedCert.description}</p>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-lg shadow-2xl z-50 animate-bounce">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;