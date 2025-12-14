import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, ShoppingCart, Play, ChevronLeft, ChevronRight, Github } from 'lucide-react';

const projects = [
  {
    title: "Startup Landing Page",
    category: "Web Design",
    description: "Modern landing page for a tech startup with conversion optimization",
    tags: ["React", "Tailwind", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Startup workspace
    // or local: "/images/portfolio/startup-landing.jpg"
    icon: Eye,
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    client: "TechStart Inc."
  },
  {
    title: "E-commerce Platform",
    category: "Web Development",
    description: "Full-featured online store with cart, checkout, and payment integration",
    tags: ["Next.js", "Stripe", "MongoDB"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // E-commerce dashboard
    // or local: "/images/portfolio/ecommerce-platform.jpg"
    icon: ShoppingCart,
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    client: "StyleHub Store"
  },
  {
    title: "Video Campaign",
    category: "Video Editing",
    description: "Social media video series for brand awareness campaign",
    tags: ["Premiere Pro", "After Effects", "Motion Graphics"],
    image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Video editing setup
    // or local: "/images/portfolio/video-campaign.jpg"
    icon: Play,
    videoUrl: "https://youtube.com",
    client: "BrandBoost Media"
  },
  {
    title: "Mobile Banking App",
    category: "Mobile App",
    description: "Secure banking application with biometric authentication",
    tags: ["React Native", "Firebase", "Node.js"],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Mobile app screens
    icon: ShoppingCart,
    liveUrl: "https://example.com",
    client: "FinTech Solutions"
  },
  {
    title: "Restaurant Management",
    category: "Web App",
    description: "Complete POS and inventory management system for restaurants",
    tags: ["Vue.js", "Express", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Restaurant interior
    icon: ShoppingCart,
    liveUrl: "https://example.com",
    client: "FoodChain Restaurants"
  },
  {
    title: "Corporate Website",
    category: "Web Design",
    description: "Corporate website with CMS and multilingual support",
    tags: ["WordPress", "PHP", "MySQL"],
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Office workspace
    icon: Eye,
    liveUrl: "https://example.com",
    client: "Global Corp Ltd."
  }
];

export default function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Web Design', 'Web Development', 'Video Editing', 'Mobile App', 'Web App'];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6">
            <Eye className="h-5 w-5 text-blue-500 mr-2" />
            <span className="text-blue-600 font-semibold">Our Portfolio</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Projects</span>
          </h2>
          
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-900">
                    {project.category}
                  </span>
                </div>
                
                {/* Hover Action Buttons */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex space-x-4">
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-4 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <ExternalLink className="h-6 w-6 text-gray-900" />
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-4 bg-white rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <Github className="h-6 w-6 text-gray-900" />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                  <project.icon className="h-6 w-6 text-blue-500" />
                </div>
                
                <p className="text-gray-600 mb-6">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Client Info */}
                {project.client && (
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-sm text-gray-500">Client</p>
                    <p className="font-medium text-gray-900">{project.client}</p>
                  </div>
                )}
              </div>
              
              {/* Corner Accent */}
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-blue-500 rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "50+", label: "Projects Completed", color: "text-blue-600" },
            { value: "98%", label: "Client Satisfaction", color: "text-purple-600" },
            { value: "40+", label: "Industries Served", color: "text-pink-600" },
            { value: "15+", label: "Awards Won", color: "text-cyan-600" }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-3`}>
                {stat.value}
              </div>
              <div className="text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full p-1 animate-gradient-x">
            <button 
  onClick={() => window.open('https://bidisha-dev.vercel.app/', '_blank')}
  className="bg-white text-gray-900 font-bold py-4 px-10 rounded-full text-lg hover:shadow-2xl transition-shadow flex items-center mx-auto group cursor-pointer"
>
  View My Portfolio ☺️
  <ExternalLink className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
</button>
          </div>
          <p className="text-gray-500 mt-6">
            Want to see more? Check out our complete portfolio
          </p>
        </motion.div>
      </div>
    </section>
  );
}