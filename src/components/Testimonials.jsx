import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Bishnu Gupta",
    role: "Former, Flow With Market",
    content: "NexusSoftWorks transformed our digital presence. Their team is professional, and the results speak for themselves.",
    rating: 5
  },
  {
    name: "Sourav Mukherjee",
    role: "Former, Inclusion Portfolio",
    content: "The best tech partner we could have asked for. They understood our vision and delivered a seamless solution.",
    rating: 5
  },
  {
    name: "Abhinandan",
    role: "Owner, Krishna Restro",
    content: "Our restaurant operations are now 10x smoother. The POS system is intuitive and very easy for my staff to use.",
    rating: 5
  },
  {
    name: "Priya Singh",
    role: "Owner, Style Studio Salon",
    content: "Instrument scheduling is now created, and my clients love the networking feature. Highly commended!",
    rating: 5
  },
  {
    name: "Rajesh Kumar",
    role: "Director, EduTech Solutions",
    content: "Their AI-powered analytics gave us insights we never had before. Game changer for our business.",
    rating: 5
  },
  {
    name: "Meera Patel",
    role: "CEO, Retail Chain",
    content: "From website to mobile app, everything works flawlessly. Excellent support team always available.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our Clients Say
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join hundreds of businesses across India who trust NexusSoftWorks for their digital transformation
          </p>
        </motion.div>

        {/* Continuous Horizontal Scrolling */}
        <div className="relative">
          
          
          {/* Second Row - Moves Right */}
          <motion.div
            className="flex space-x-6"
            animate={{ x: [-1500, 0] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...testimonials, ...testimonials].reverse().map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 md:w-96 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
              >
                <Quote className="h-8 w-8 text-purple-400 mb-4" />
                <p className="text-gray-300 text-lg mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t border-gray-700 pt-4">
                  <div className="text-white font-bold text-lg">{testimonial.name}</div>
                  <div className="text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Gradient Overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-900 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-900 to-transparent z-10" />
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center justify-center p-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
            <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-8 rounded-full text-lg transition-colors">
              Become Our Next Success Story →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}