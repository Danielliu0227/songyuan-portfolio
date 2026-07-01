import React from 'react'

// ==============================================
// 👇 EDIT THESE LINKS WITH YOUR REAL INFO 👇
// ==============================================
const SOCIAL_LINKS = {
  linkedIn: "#", // Replace with your LinkedIn profile URL
  github: "#",   // Replace with your GitHub profile URL
  email: "#"     // Replace with your email (e.g., "mailto:you@example.com")
}

const RESUME_LINK = "#" // Replace with your resume download link (Google Drive, Dropbox, etc.)

const PROJECT_LINKS = {
  aiResumeAssistant: {
    github: "#", // Replace with GitHub repo link for AI Resume Assistant
    liveDemo: "#" // Replace with live demo link for AI Resume Assistant
  },
  nurseQAAssistant: {
    github: "#", // Replace with GitHub repo link for Nurse Q&A Assistant
    liveDemo: "#" // Replace with live demo link for Nurse Q&A Assistant
  },
  globalGTMResearchAgent: {
    github: "#", // Replace with GitHub repo link for Global GTM Research Agent
    liveDemo: "#" // Replace with live demo link for Global GTM Research Agent
  },
  personalPortfolioWebsite: {
    github: "#", // Replace with GitHub repo link for this portfolio website
    liveDemo: "#" // Replace with live demo link for this portfolio website
  }
}
// ==============================================
// ☝️ EDIT THESE LINKS WITH YOUR REAL INFO ☝️
// ==============================================

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center md:justify-between items-center h-16">
            <div className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Songyuan Liu</div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">About</a>
              <a href="#education" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Education</a>
              <a href="#experience" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Experience</a>
              <a href="#skills" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Skills</a>
              <a href="#projects" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Projects</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-36 md:pt-40 pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-400/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-100/30 to-indigo-100/30 rounded-full blur-2xl"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12 md:mb-16">
            {/* Profile Avatar */}
            <div className="flex-shrink-0 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full blur-xl opacity-40 animate-pulse"></div>
              <div className="relative w-36 h-36 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-5xl md:text-7xl font-bold text-white shadow-2xl border-4 border-white">
                SL
              </div>
              <div className="absolute -bottom-2 -right-2 bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-lg border border-gray-100">
                <span className="text-xs font-semibold text-gray-700">Open to Internships</span>
              </div>
            </div>

            {/* Hero Content */}
            <div className="flex-1 text-center md:text-left">
              {/* Badges */}
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4 md:mb-6">
                {["AI Product", "GTM Strategy", "Product Marketing", "Vibe Coding"].map((badge, idx) => (
                  <span key={idx} className="px-3 py-1.5 md:px-4 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-full shadow-sm">
                    {badge}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Songyuan</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mb-2 md:mb-3">
                Master of Management (Marketing) @ University of Melbourne
              </p>
              <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 max-w-2xl">
                Master of Management (Marketing) student at the University of Melbourne exploring AI Product, GTM, Product Marketing, and Product Operations through AI-assisted prototyping and vibe coding projects.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
                <a href="#projects" className="px-7 py-3 md:px-9 md:py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl font-semibold min-h-[44px]">
                  View Projects
                </a>
                <a href="#contact" className="px-7 py-3 md:px-9 md:py-3.5 bg-white border-2 border-gray-200 text-gray-800 rounded-xl hover:bg-gray-50 transition-all shadow-sm hover:shadow-md font-semibold min-h-[44px]">
                  Get in Touch
                </a>
              </div>
            </div>
          </div>

          {/* Hero Highlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {[
              { title: "AI-assisted Product Prototyping", desc: "Rapidly validate ideas with AI-powered tools like Trae & GitHub Copilot", icon: "🚀" },
              { title: "GTM & Market Research", desc: "Develop go-to-market strategies backed by data-driven market analysis", icon: "📊" },
              { title: "Customer Experience Insight", desc: "Leverage hospitality background to create user-centric products", icon: "💡" }
            ].map((highlight, idx) => (
              <div key={idx} className="bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="text-3xl mb-3">{highlight.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{highlight.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{highlight.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          <div className="space-y-4 text-gray-700">
            <p className="text-base md:text-lg leading-relaxed">
              I'm currently pursuing a Master of Management (Marketing) at the University of Melbourne, with a background in International Hotel Management from Royal Roads University.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              My hospitality experience has given me a strong foundation in customer experience, restaurant operations, and cross-cultural service. I'm now exploring how these skills translate to AI Product, GTM, Growth, Product Marketing, and Product Operations roles.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              I'm currently building AI-assisted portfolio projects using Trae, GitHub, and vibe coding tools to learn and demonstrate my capabilities in these areas.
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Education</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          <div className="space-y-5 md:space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">University of Melbourne</h3>
                  <p className="text-blue-600 font-medium text-base md:text-lg">Master of Management (Marketing)</p>
                </div>
                <p className="text-gray-500 font-medium mt-2 md:mt-0 text-sm md:text-base">2026 – Present</p>
              </div>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">Royal Roads University</h3>
                  <p className="text-blue-600 font-medium text-base md:text-lg">Bachelor of Arts in International Hotel Management</p>
                </div>
                <p className="text-gray-500 font-medium mt-2 md:mt-0 text-sm md:text-base">2018 – 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Experience</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          <div className="space-y-5 md:space-y-6">
            <div className="bg-gray-50 p-6 md:p-7 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">Hyatt</h3>
              <p className="text-blue-600 font-medium mb-3 text-sm md:text-base">Hospitality Internship</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Gained hands-on experience in premium hospitality operations, guest service excellence, and customer experience in an international hotel environment.</p>
            </div>
            <div className="bg-gray-50 p-6 md:p-7 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">Tendon Kohaku</h3>
              <p className="text-blue-600 font-medium mb-3 text-sm md:text-base">Restaurant Operations & Customer Experience</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Supported fast-paced restaurant operations, customer communication, and service coordination, handling customer needs during busy peak hours.</p>
            </div>
            <div className="bg-gray-50 p-6 md:p-7 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">ChiCoo</h3>
              <p className="text-blue-600 font-medium mb-3 text-sm md:text-base">Community Operations & Product Feedback</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Supported community operations, collected product and user feedback, helped understand customer preferences, and contributed ideas for product improvements.</p>
            </div>
            <div className="bg-gray-50 p-6 md:p-7 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">Content Creation</h3>
              <p className="text-blue-600 font-medium mb-3 text-sm md:text-base">Social Media Practice</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Practiced storytelling through short-form content, experimented with social media engagement, worked on personal branding, and learned about audience understanding.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              { title: "GTM & Product Marketing", skills: ["Go-to-Market Strategy", "Product Marketing", "Market Research", "Growth Marketing", "User Persona", "Customer Journey"], bgClass: "bg-blue-50", textClass: "text-blue-700" },
              { title: "AI & Product Thinking", skills: ["AI Tools", "Product Thinking", "AI Product Prototyping", "Vibe Coding", "Problem Solving"], bgClass: "bg-purple-50", textClass: "text-purple-700" },
              { title: "Customer & Community", skills: ["Customer Experience", "Community Operations", "Cross-cultural Communication", "Content Strategy", "User Feedback"], bgClass: "bg-green-50", textClass: "text-green-700" },
              { title: "Tools & Execution", skills: ["GitHub", "Trae", "AI Coding Assistants", "Social Media", "Content Creation"], bgClass: "bg-gray-100", textClass: "text-gray-700" }
            ].map((category, idx) => (
              <div key={idx} className="bg-white p-6 md:p-7 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIdx) => (
                    <span key={skillIdx} className={`px-3 py-1.5 ${category.bgClass} ${category.textClass} text-sm rounded-full font-medium`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              {
                title: "AI Resume Assistant",
                type: "AI Tool Prototype",
                whatIBuilt: "An AI-assisted career tool prototype and resume presentation project designed to help users structure and present professional experience for internship and job applications.",
                whatILearned: "How to apply product thinking to career tech problems and build AI-assisted workflows for practical use cases.",
                tags: ["AI Tools", "Career Tech", "Product Thinking", "Vibe Coding"],
                typeBgClass: "bg-blue-100",
                typeTextClass: "text-blue-700",
                tagBgClass: "bg-blue-50",
                tagTextClass: "text-blue-700",
                links: PROJECT_LINKS.aiResumeAssistant
              },
              {
                title: "Nurse Q&A Assistant",
                type: "Healthcare Q&A Exploration",
                whatIBuilt: "A learning prototype AI assistant inspired by my mother's real nursing experience, exploring healthcare Q&A and patient communication support (not formal medical advice).",
                whatILearned: "The importance of human-centered design and domain-specific context when exploring AI in healthcare-related applications.",
                tags: ["AI Assistant", "Healthcare", "Human-centered Design", "Q&A"],
                typeBgClass: "bg-green-100",
                typeTextClass: "text-green-700",
                tagBgClass: "bg-green-50",
                tagTextClass: "text-green-700",
                links: PROJECT_LINKS.nurseQAAssistant
              },
              {
                title: "Global GTM Research Agent",
                type: "GTM Research Prototype",
                whatIBuilt: "A GTM research tool concept and prototype for international market analysis, persona building, competitor research, and launch planning.",
                whatILearned: "How to translate market research needs into structured workflows and simple AI-powered features for global product planning.",
                tags: ["GTM", "Market Research", "AI Product", "International Business"],
                typeBgClass: "bg-purple-100",
                typeTextClass: "text-purple-700",
                tagBgClass: "bg-purple-50",
                tagTextClass: "text-purple-700",
                links: PROJECT_LINKS.globalGTMResearchAgent
              },
              {
                title: "Personal Portfolio Website",
                type: "Personal Branding Site",
                whatIBuilt: "My own personal portfolio built with React, Vite, and Tailwind CSS to showcase my career direction and AI-assisted projects.",
                whatILearned: "How to translate personal brand and career goals into a clean, professional digital presentation.",
                tags: ["React", "Tailwind CSS", "Portfolio", "Personal Branding"],
                typeBgClass: "bg-gray-200",
                typeTextClass: "text-gray-700",
                tagBgClass: "bg-gray-100",
                tagTextClass: "text-gray-700",
                links: PROJECT_LINKS.personalPortfolioWebsite
              }
            ].map((project, idx) => (
              <div key={idx} className="bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-3 py-1 ${project.typeBgClass} ${project.typeTextClass} text-xs font-semibold rounded-full`}>
                    {project.type}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">{project.title}</h3>
                
                <div className="space-y-3 mb-5">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">What I Built</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{project.whatIBuilt}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">What I Learned</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{project.whatILearned}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIdx) => (
                    <span key={tagIdx} className={`px-3 py-1 ${project.tagBgClass} ${project.tagTextClass} text-xs rounded-full font-medium`}>
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2.5 bg-gray-900 text-white rounded-lg text-center hover:bg-gray-800 transition-all text-sm font-semibold min-h-[44px]">
                    GitHub
                  </a>
                  <a href={project.links.liveDemo} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-center hover:bg-gray-100 transition-all text-sm font-semibold min-h-[44px]">
                    Live Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Resume</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          <p className="text-gray-600 mb-8 md:mb-10 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">Download my resume or connect with me to discuss AI Product, GTM, Product Marketing, or Product Operations internship opportunities.</p>
          <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer" className="inline-block px-10 py-3.5 md:px-12 md:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-xl hover:shadow-2xl font-semibold text-base md:text-lg min-h-[44px]">
            Download Resume
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Let's Connect</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
          </div>
          <p className="text-gray-600 mb-10 md:mb-12 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            I'm actively seeking internship opportunities in AI Product, GTM, Product Marketing, and related roles.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <a href={SOCIAL_LINKS.linkedIn} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 md:px-10 md:py-4 bg-white border-2 border-gray-200 text-gray-800 rounded-xl hover:bg-gray-50 transition-all font-semibold shadow-md hover:shadow-lg min-h-[44px]">
              LinkedIn
            </a>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 md:px-10 md:py-4 bg-white border-2 border-gray-200 text-gray-800 rounded-xl hover:bg-gray-50 transition-all font-semibold shadow-md hover:shadow-lg min-h-[44px]">
              GitHub
            </a>
            <a href={SOCIAL_LINKS.email} className="px-8 py-3.5 md:px-10 md:py-4 bg-white border-2 border-gray-200 text-gray-800 rounded-xl hover:bg-gray-50 transition-all font-semibold shadow-md hover:shadow-lg min-h-[44px]">
              Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 md:py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-gray-400 text-center">
        <p className="text-base md:text-lg">© 2026 Songyuan Liu. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App
