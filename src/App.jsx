import { useState } from "react";
import emailjs from "@emailjs/browser";

function App() {
  const [isHovered, setIsHovered] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailMethod, setEmailMethod] = useState("emailjs"); // "emailjs", "netlify", "serverless"

  const handlePlayDemo = () => {
    // Replace this URL with your actual game demo link
    window.open("https://your-game-demo-url.com", "_blank");
  };

  const handleViewCode = () => {
    // Replace this URL with your actual GitHub repository link
    window.open("https://github.com/yourusername/your-game-repo", "_blank");
  };

  const handleFilma365Demo = () => {
    // Check if the website is working properly
    const isWorking = window.confirm(
      "The Filma365 website is currently being updated. Would you like to visit the GitHub repository to see the code and setup instructions?"
    );

    if (isWorking) {
      window.open("https://github.com/Arian-Racaj/Filma365", "_blank");
    } else {
      window.open("https://filma365.vercel.app", "_blank");
    }
  };

  const handleFilma365Code = () => {
    window.open("https://github.com/Arian-Racaj/Filma365", "_blank");
  };

  const scrollToProjects = () => {
    document.getElementById("projects").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToAbout = () => {
    document.getElementById("about").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToContact = () => {
    document.getElementById("contact").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // EmailJS Method
  const sendEmailWithEmailJS = async () => {
    return await emailjs.send(
      "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
      "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
      {
        to_email: "aracaj4@gmail.com",
        from_name: contactForm.name,
        from_email: contactForm.email,
        message: contactForm.message,
      },
      "YOUR_PUBLIC_KEY" // Replace with your EmailJS public key
    );
  };

  // Netlify Forms Method
  const sendEmailWithNetlify = async () => {
    const formData = new FormData();
    formData.append("name", contactForm.name);
    formData.append("email", contactForm.email);
    formData.append("message", contactForm.message);
    formData.append("to", "aracaj4@gmail.com");

    return await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString(),
    });
  };

  // Serverless Function Method
  const sendEmailWithServerless = async () => {
    return await fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: contactForm.name,
        email: contactForm.email,
        message: contactForm.message,
        to: "aracaj4@gmail.com",
      }),
    });
  };

  // Fallback Method (mailto)
  const sendEmailWithMailto = () => {
    const emailContent = `
Name: ${contactForm.name}
Email: ${contactForm.email}
Message: ${contactForm.message}

---
Sent from Arian Racaj's Portfolio Website
    `;

    const mailtoLink = `mailto:aracaj4@gmail.com?subject=New Message from Portfolio - ${
      contactForm.name
    }&body=${encodeURIComponent(emailContent)}`;

    window.location.href = mailtoLink;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let result;

      switch (emailMethod) {
        case "emailjs":
          result = await sendEmailWithEmailJS();
          console.log("EmailJS result:", result);
          break;
        case "netlify":
          result = await sendEmailWithNetlify();
          console.log("Netlify result:", result);
          break;
        case "serverless":
          result = await sendEmailWithServerless();
          console.log("Serverless result:", result);
          break;
        default:
          sendEmailWithMailto();
          break;
      }

      // Reset form
      setContactForm({ name: "", email: "", message: "" });

      // Show success message
      setTimeout(() => {
        alert("Thank you for your message! I'll get back to you soon.");
        setIsSubmitting(false);
      }, 1000);
    } catch (error) {
      console.error("Error sending message:", error);

      // Fallback to mailto if other methods fail
      alert(
        "There was an error with the email service. Opening your email client as a fallback."
      );
      sendEmailWithMailto();
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">AR</span>
              </div>
              <span className="text-white font-semibold text-xl">
                Arian Racaj
              </span>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="text-white hover:text-gray-300 transition-colors duration-200 font-medium"
              >
                Home
              </a>
              <button
                onClick={scrollToAbout}
                className="text-white hover:text-gray-300 transition-colors duration-200 font-medium cursor-pointer"
              >
                About
              </button>
              <button
                onClick={scrollToProjects}
                className="text-white hover:text-gray-300 transition-colors duration-200 font-medium cursor-pointer"
              >
                Projects
              </button>
              <button
                onClick={scrollToContact}
                className="text-white hover:text-gray-300 transition-colors duration-200 font-medium cursor-pointer"
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white p-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center px-6 w-full max-w-6xl">
          {/* Hero Content */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
              Arian Racaj
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Game Developer & Web Developer
            </p>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              Creating immersive gaming experiences with Unity and modern game
              development technologies
            </p>
          </div>

          {/* Big CTA Button */}
          <div className="mb-16">
            <button
              className={`
                relative px-12 py-6 text-xl font-semibold rounded-full
                transition-all duration-300 transform
                ${
                  isHovered
                    ? "bg-white text-black shadow-2xl shadow-white/20 scale-105"
                    : "bg-transparent text-white border-2 border-white hover:bg-white hover:text-black"
                }
              `}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              View My Work
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-8 text-gray-400">
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* About Me Section */}
      <div id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            About Me
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Content */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white mb-6">
                Game Developer & Web Developer
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a passionate developer with expertise in both game
                development and web technologies. I love creating immersive
                gaming experiences with Unity while also building modern,
                responsive web applications.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                With a strong foundation in both game development and web
                technologies, I bring creativity and technical excellence to
                every project I work on.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-white mb-6">My Skills</h4>
              <div className="grid grid-cols-2 gap-4">
                {/* Game Development Skills */}
                <div className="space-y-4">
                  <h5 className="text-lg font-semibold text-blue-300">
                    Game Development
                  </h5>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-300">Unity</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-300">C#</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-300">Game Design</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-300">3D Graphics</span>
                    </div>
                  </div>
                </div>

                {/* Web Development Skills */}
                <div className="space-y-4">
                  <h5 className="text-lg font-semibold text-green-300">
                    Web Development
                  </h5>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">JavaScript</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">React</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">HTML & CSS</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">Tailwind CSS</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Skills */}
              <div className="mt-8">
                <h5 className="text-lg font-semibold text-purple-300 mb-4">
                  Additional Skills
                </h5>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                    Git & GitHub
                  </span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                    Responsive Design
                  </span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                    Problem Solving
                  </span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                    Team Collaboration
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            My Projects
          </h2>

          {/* Featured Projects */}
          <div className="space-y-16">
            {/* Filma365 Project */}
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                Featured Web Project
              </h3>
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="text-left">
                    <h4 className="text-2xl font-bold text-white mb-4">
                      Filma365 - Movie Website
                    </h4>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      A modern movie website built with React and Vite,
                      featuring a clean design, responsive layout, and smooth
                      user experience. The project showcases my web development
                      skills with modern technologies. Currently being updated
                      with improved functionality.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                        React
                      </span>
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
                        JavaScript
                      </span>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                        Vite
                      </span>
                      <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm">
                        CSS
                      </span>
                    </div>
                    <div className="flex space-x-4">
                      <button
                        onClick={handleFilma365Demo}
                        className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200"
                      >
                        Live Demo
                      </button>
                      <button
                        onClick={handleFilma365Code}
                        className="px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200"
                      >
                        View Code
                      </button>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl p-8 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                        <svg
                          className="w-12 h-12 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      </div>
                      <p className="text-white font-semibold">Filma365</p>
                      <p className="text-gray-400 text-sm">Movie Website</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Unity Game Project */}
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                Featured Game Project
              </h3>
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="text-left">
                    <h4 className="text-2xl font-bold text-white mb-4">
                      Unity Game Project
                    </h4>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      A complete game developed with Unity, showcasing advanced
                      game mechanics, smooth animations, and engaging gameplay.
                      Built with C# scripting and optimized for performance
                      across multiple platforms.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                        Unity
                      </span>
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
                        C#
                      </span>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                        Game Development
                      </span>
                      <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm">
                        3D Graphics
                      </span>
                    </div>
                    <div className="flex space-x-4">
                      <button
                        onClick={handlePlayDemo}
                        className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200"
                      >
                        Play Demo
                      </button>
                      <button
                        onClick={handleViewCode}
                        className="px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-black transition-colors duration-200"
                      >
                        View Code
                      </button>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl p-8 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                        <svg
                          className="w-12 h-12 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                      </div>
                      <p className="text-white font-semibold">Unity Game</p>
                      <p className="text-gray-400 text-sm">
                        Interactive 3D Experience
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Projects Grid */}
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Mobile Game</h4>
              <p className="text-gray-300 mb-4">
                A mobile game developed with Unity, featuring touch controls and
                mobile-optimized graphics.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs">
                  Unity
                </span>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs">
                  Mobile
                </span>
              </div>
              <button className="w-full px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-black transition-colors duration-200">
                View Project
              </button>
            </div>

            {/* Project Card 2 */}
            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                VR Experience
              </h4>
              <p className="text-gray-300 mb-4">
                An immersive VR game created with Unity, featuring 3D
                environments and interactive elements.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                  VR
                </span>
                <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded-full text-xs">
                  3D
                </span>
              </div>
              <button className="w-full px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-black transition-colors duration-200">
                View Project
              </button>
            </div>

            {/* Project Card 3 */}
            <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                2D Platformer
              </h4>
              <p className="text-gray-300 mb-4">
                A classic 2D platformer game with pixel art graphics and smooth
                gameplay mechanics.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-orange-500/20 text-orange-300 rounded-full text-xs">
                  2D
                </span>
                <span className="px-2 py-1 bg-red-500/20 text-red-300 rounded-full text-xs">
                  Pixel Art
                </span>
              </div>
              <button className="w-full px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-black transition-colors duration-200">
                View Project
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Contact Me
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  Get In Touch
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  I'm always interested in new opportunities and exciting
                  projects. Whether you have a question or just want to say hi,
                  feel free to reach out!
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Phone</p>
                    <p className="text-gray-300">+383 48 395-295</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <p className="text-gray-300">aracaj4@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-purple-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Location</p>
                    <p className="text-gray-300">Kosovo</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">
                Send Message
              </h3>

              {/* Email Method Selector */}
              <div className="mb-6">
                <label className="block text-white font-medium mb-2">
                  Email Method
                </label>
                <select
                  value={emailMethod}
                  onChange={(e) => setEmailMethod(e.target.value)}
                  className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 transition-colors duration-200"
                >
                  <option value="emailjs">EmailJS (Recommended)</option>
                  <option value="netlify">Netlify Forms</option>
                  <option value="serverless">Serverless Function</option>
                  <option value="mailto">Email Client (Fallback)</option>
                </select>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-white font-medium mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors duration-200"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-white font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors duration-200"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-white font-medium mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors duration-200 resize-none"
                    placeholder="Your message..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                    isSubmitting
                      ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
