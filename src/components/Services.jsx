import { motion } from 'framer-motion';
import { Palette, Code, Video, Sparkles, ArrowRight, CheckCircle, Zap } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: "Web Design",
    description: "Modern UI/UX, responsive, conversion-focused designs that engage users and drive results.",
    features: ["UI/UX Design", "Responsive Design", "Prototyping", "Brand Identity"],
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-50 to-cyan-50",
    color: "blue"
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Fast, scalable websites using modern technologies like React, Next.js, and Node.js.",
    features: ["Frontend Development", "Backend Development", "E-commerce", "API Integration"],
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-50 to-pink-50",
    color: "purple"
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "Short-form ads, reels, and promo videos that capture attention and tell your story.",
    features: ["Social Media Videos", "Product Demos", "Motion Graphics", "Color Grading"],
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-50 to-red-50",
    color: "orange"
  }
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Floating Sparkles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20 relative"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-10 left-1/2 transform -translate-x-1/2"
          >
            <Sparkles className="h-20 w-20 text-blue-400/30" />
          </motion.div>
          
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6">
            <Zap className="h-5 w-5 text-blue-500 mr-2" />
            <span className="text-blue-600 font-semibold">Our Services</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our Services
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We don't just build products—we create experiences that convert visitors into customers and ideas into reality.
          </p>
        </motion.div>
        
        {/* Services Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -15 }}
              animate={{ y: [0, -10, 0] }}
              
              className="relative group"
            >
              {/* Card Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
              
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 group-hover:border-transparent shadow-lg group-hover:shadow-2xl transition-all duration-500">
                
                {/* Floating Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`absolute -top-6 left-8 w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg`}
                >
                  <service.icon className="h-8 w-8 text-white" />
                </motion.div>
                
                {/* Service Number */}
                <div className="text-right mb-4">
                  <span className="text-5xl font-bold text-gray-100">0{index + 1}</span>
                </div>
                
                {/* Content */}
                <div className="mt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="space-y-3 mb-10">
                    {service.features.map((feature) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ x: 5 }}
                        className="flex items-center text-gray-700 group/feature"
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 group-hover/feature:scale-110 transition-transform" />
                        <span className="group-hover/feature:text-gray-900 transition-colors">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  
                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 rounded-xl bg-gradient-to-r ${service.gradient} text-white font-semibold flex items-center justify-center group/btn transition-all`}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-5 w-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
              
              {/* Corner Accent */}
              <div className={`absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-${service.color}-500 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            </motion.div>
          ))}
        </div>
        
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-24 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl p-8 md:p-12 border border-gray-200/30"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "300+", label: "Projects Delivered", color: "text-blue-600" },
              { value: "98%", label: "Client Satisfaction", color: "text-purple-600" },
              { value: "50+", label: "Industries Served", color: "text-pink-600" },
              { value: "24/7", label: "Support Available", color: "text-cyan-600" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-3`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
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
            <button className="bg-white text-gray-900 font-bold py-4 px-10 rounded-full text-lg hover:shadow-2xl transition-shadow flex items-center group">
              View All Services
              <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
          <p className="text-gray-500 mt-6">
            Get a free consultation on your project
          </p>
        </motion.div>
      </div>
    </section>
  );
}