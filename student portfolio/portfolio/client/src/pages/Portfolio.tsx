import React, { useState } from 'react';

const Portfolio = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scrolling using JavaScript
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false); // Close mobile menu if open
    
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 60, // offset for fixed header
        behavior: 'smooth'
      });
    }
  };

  // Basic JavaScript form validation
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    // Simple validation rules
    if (!name || name.trim().length < 2) {
      alert("Error: Please enter a valid name (at least 2 characters).");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      alert("Error: Please enter a valid email address.");
      return;
    }
    
    if (!message || message.trim().length < 10) {
      alert("Error: Message must be at least 10 characters long.");
      return;
    }
    
    // Success
    alert("Success! Your message has been sent.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
      
      {/* Header / Navigation Bar */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <img 
              src="/profile.jpg" 
              alt="Preeti" 
              className="w-8 h-8 rounded-full object-cover border border-gray-200"
            />
            <span>PP<span className="text-blue-500">N</span></span>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" onClick={(e) => handleScroll(e, 'home')} className="nav-link text-gray-600 font-medium text-sm uppercase tracking-wide">Home</a>
            <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="nav-link text-gray-600 font-medium text-sm uppercase tracking-wide">About</a>
            <a href="#skills" onClick={(e) => handleScroll(e, 'skills')} className="nav-link text-gray-600 font-medium text-sm uppercase tracking-wide">Skills</a>
            <a href="#projects" onClick={(e) => handleScroll(e, 'projects')} className="nav-link text-gray-600 font-medium text-sm uppercase tracking-wide">Projects</a>
            <a href="#resume" onClick={(e) => handleScroll(e, 'resume')} className="nav-link text-gray-600 font-medium text-sm uppercase tracking-wide">Resume</a>
            <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="nav-link text-gray-600 font-medium text-sm uppercase tracking-wide">Contact</a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-600 focus:outline-none" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-2 flex flex-col space-y-3 shadow-md pb-4">
            <a href="#home" onClick={(e) => handleScroll(e, 'home')} className="text-gray-700 py-2">Home</a>
            <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="text-gray-700 py-2">About</a>
            <a href="#skills" onClick={(e) => handleScroll(e, 'skills')} className="text-gray-700 py-2">Skills</a>
            <a href="#projects" onClick={(e) => handleScroll(e, 'projects')} className="text-gray-700 py-2">Projects</a>
            <a href="#resume" onClick={(e) => handleScroll(e, 'resume')} className="text-gray-700 py-2">Resume</a>
            <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="text-gray-700 py-2">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 min-h-[90vh] flex flex-col justify-center items-center text-center bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <img 
              src="/profile.jpg" 
              alt="Preeti Pratyush Nayak" 
              className="w-40 h-40 rounded-full object-cover mx-auto shadow-md border-4 border-white"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Preeti Pratyush Nayak
          </h1>
          <h2 className="text-xl md:text-2xl text-blue-600 font-medium mb-6">
            Student | Computer Science Engineering (AI & ML)
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-10 text-lg">
            Motivated 2nd-year B.Tech student with a strong foundation in programming, data structures, and emerging AI technologies. Passionate about problem-solving and building real-world solutions.
          </p>
          <a 
            href="/resume_1772017538293.pdf" 
            download
            className="btn-primary inline-block bg-blue-600 text-white font-medium py-3 px-8 rounded shadow-sm hover:shadow-md"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2">Educational Background</h3>
              <ul className="space-y-4 text-gray-600">
                <li>
                  <strong className="block text-gray-800">GIET University, Gunupur</strong>
                  B.Tech CSE (AI & ML) | GPA: 7.2 | Expected May 2028
                </li>
                <li>
                  <strong className="block text-gray-800">Jupiter Public School, Khordha</strong>
                  Graduated April 2024
                </li>
                <li>
                  <strong className="block text-gray-800">Jawahar Navodaya Vidyalaya, Phulbani</strong>
                  Graduated April 2022
                </li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2">Career Goals</h3>
                <p className="text-gray-600">
                  Seeking an entry-level opportunity to contribute to innovative technology solutions while continuously enhancing my technical and professional skills in the fields of Artificial Intelligence and Machine Learning.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2">Strengths & Interests</h3>
                <p className="text-gray-600 mb-2">
                  Strong analytical thinker with a passion for applying machine learning concepts to real-world use cases. 
                </p>
                <p className="text-gray-600">
                  Interested in blockchain technology, data analysis, and organizing tech-focused networking events.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">My Skills</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Technical Skills with Progress Bars */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Technical Skills</h3>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm font-medium text-gray-700">
                  <span>Python</span>
                  <span>85%</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm font-medium text-gray-700">
                  <span>Java / C</span>
                  <span>75%</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: '75%' }}></div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm font-medium text-gray-700">
                  <span>HTML & Web</span>
                  <span>80%</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm font-medium text-gray-700">
                  <span>Power BI & Excel</span>
                  <span>70%</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: '70%' }}></div>
                </div>
              </div>
            </div>
            
            {/* Soft Skills */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Soft Skills & Tools</h3>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 text-lg font-bold">•</span>
                    <span><strong>Logical Thinking:</strong> Ability to break down complex problems into manageable components.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 text-lg font-bold">•</span>
                    <span><strong>Team Collaboration:</strong> Experienced in managing and facilitating team meetings and networking events.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 text-lg font-bold">•</span>
                    <span><strong>Adaptability:</strong> Quick learner, capable of picking up new programming languages and tools.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 text-lg font-bold">•</span>
                    <span><strong>Other Tools:</strong> Adobe Creative Suite, Data Analysis Models.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Projects & Experience</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="project-card bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="h-40 bg-blue-50 flex items-center justify-center border-b border-gray-100">
                <svg className="w-16 h-16 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Blockchain in Cryptocurrency</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  Research and implementation project exploring the fundamental mechanics of blockchain technology within cryptocurrency ecosystems.
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">Python</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">Blockchain</span>
                </div>
                <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
                  View Project
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="h-40 bg-indigo-50 flex items-center justify-center border-b border-gray-100">
                <svg className="w-16 h-16 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Business Operations Analysis</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  Developed an analysis model to assess future contracts and evaluate current business solutions for client services during an IT internship.
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">Excel</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">Power BI</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">Data Analysis</span>
                </div>
                <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
                  View Case Study
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="h-40 bg-teal-50 flex items-center justify-center border-b border-gray-100">
                <svg className="w-16 h-16 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">IT Association Portal</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                  Organized and managed technical networking events and programs as Vice President of the Information Management Association.
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">Management</span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">Leadership</span>
                </div>
                <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
                  View Details
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20 px-4 bg-white border-t border-b border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Resume & Credentials</h2>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            A comprehensive overview of my academic achievements, certifications, and professional experiences.
          </p>
          
          <div className="bg-gray-50 p-8 rounded-lg text-left mb-10 border border-gray-100">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Summary</h4>
            <p className="text-gray-700 text-sm mb-6">
              Computer Science Engineering student specializing in AI & ML. Experienced in collaborating with teams, analyzing business models, and facilitating technical meetings. Certified in Advanced Python.
            </p>
            
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Certifications</h4>
            <ul className="text-gray-700 text-sm space-y-2">
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Advanced Python Certification
              </li>
            </ul>
          </div>
          
          <a 
            href="/resume_1772017538293.pdf" 
            download
            className="btn-primary inline-flex items-center bg-blue-600 text-white font-medium py-3 px-8 rounded shadow-sm hover:shadow-md"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
            </svg>
            Download Full Resume (PDF)
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-center text-gray-600 mb-12">Feel free to reach out for opportunities or just to say hi!</p>
          
          <div className="grid md:grid-cols-5 gap-10">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4 text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Email</h4>
                    <a href="mailto:preetipratyushnayak@gmail.com" className="text-gray-900 font-medium hover:text-blue-600">preetipratyushnayak@gmail.com</a>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4 text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Phone</h4>
                    <p className="text-gray-900 font-medium">7735773326</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-3 rounded-full mr-4 text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Location</h4>
                    <p className="text-gray-900 font-medium">Odisha • Bhanjanagar</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3 bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none"
                    placeholder="How can I help you?"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="btn-primary w-full bg-gray-900 text-white font-medium py-3 px-4 rounded-md hover:bg-gray-800"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Preeti Pratyush Nayak. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
