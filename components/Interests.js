import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiHeart, FiGlobe, FiBookOpen } from 'react-icons/fi'

export default function Interests() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const interests = [
    {
      icon: FiHeart,
      title: 'Gym & Fitness',
      description: 'Dedicated to maintaining physical health and wellness through regular gym workouts and fitness routines.',
      color: 'from-red-500 to-pink-600'
    },
    {
      icon: FiGlobe,
      title: 'Travelling',
      description: 'Exploring new cultures, destinations, and adventures around the world.',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      icon: FiBookOpen,
      title: 'Reading Fiction',
      description: 'Immersing in fictional worlds to spark creativity and imagination.',
      color: 'from-indigo-500 to-blue-600'
    }
  ]

  return (
    <section id="interests" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Interests & <span className="gradient-text">Passions</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Beyond coding and AI, these are the things that keep me motivated and inspired
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {interests.map((interest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${interest.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                  <interest.icon className="text-2xl text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors text-center">
                  {interest.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed text-center">
                  {interest.description}
                </p>
                
                <div className={`absolute inset-0 bg-gradient-to-r ${interest.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Balance & Growth</h3>
            <p className="text-lg text-gray-600">
              I believe in maintaining a healthy work-life balance. Whether it's pushing my limits at the gym, 
              exploring new destinations, or getting lost in a good book, these interests keep me grounded and motivated.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
