import { motion } from 'framer-motion';
import { Brain, Clock, Users, Shield, Zap, TrendingUp } from 'lucide-react';

const features = [

  {
    icon: Brain,
    title: "Multi-Disciplinary Expertise",
    description: "A single team with expertise across design, development, video, and digital—ensuring consistency and quality across every touchpoint.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Clock,
    title: "Creative + Strategic Thinking",
    description: "We don’t just create good-looking work; we align creativity with clear business goals for real impact.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Zap,
    title: "Fast & Efficient Execution",
    description: "Streamlined workflows and clear communication help us deliver high-quality results on time.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Users,
    title: "Client-First Mindset",
    description: "Your goals drive every decision we make. We treat your project like our own.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Shield,
    title: "Reliable & Professional",
    description: "We follow best practices, maintain transparency, and deliver solutions you can depend on.",
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: TrendingUp,
    title: "Results That Matter",
    description: "Our focus is on measurable growth—better engagement, stronger branding, and long-term value.",
    color: "from-rose-500 to-pink-500"
  }
]

export default function WhyChooseUsModern() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">ITWorks</span>?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes us the preferred choice for businesses across India
          </p>
        </motion.div>

        {/* Continuous Scrolling Container */}
        <div className="relative h-[500px] overflow-hidden">
          {/* First Column - Moves Up */}
          <motion.div
            className="absolute left-0 top-0 w-1/3 space-y-6"
            animate={{ y: [0, -1000] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...features, ...features].map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Second Column - Moves Down */}
          <motion.div
            className="absolute left-1/3 top-0 w-1/3 space-y-6 transform -translate-x-1/2"
            animate={{ y: [-1000, 0] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...features, ...features].reverse().map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Third Column - Moves Up */}
          <motion.div
            className="absolute right-0 top-0 w-1/3 space-y-6"
            animate={{ y: [0, -1000] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...features, ...features].map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Gradient Overlays for fade effect */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-white to-transparent z-10" />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-10" />
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: "500+", label: "Projects Completed" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "50+", label: "Industries Served" },
            { value: "24/7", label: "Support Available" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}