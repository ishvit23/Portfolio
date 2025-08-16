import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiUsers, FiTrendingUp, FiTarget } from 'react-icons/fi'

export default function Leadership() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const leadership = [
    {
      title: 'Vice-Captain',
      organization: 'NIIT University',
      icon: FiUsers,
      description: 'Leading student initiatives and representing the student body in university decisions.',
      achievements: ['Student Representation', 'Event Coordination', 'Team Leadership']
    },
    {
      title: 'Fest Organizer',
      organization: 'Ingenuity Fest',
      icon: FiTrendingUp,
      description: 'Organizing one of the largest technical and cultural festivals at NIIT University.',
      achievements: ['Event Management', 'Budget Planning', 'Vendor Coordination']
    },
    {
      title: 'Fitness Coordinator',
      organization: 'NIIT University Gym',
      icon: FiTarget,
      description: 'Managing fitness programs and promoting health and wellness among students.',
      achievements: ['Program Development', 'Health Advocacy', 'Community Building']
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Leadership & Extracurricular</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {leadership.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center bg-gray-50 rounded-lg p-8 card-hover"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                <role.icon className="text-2xl" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{role.title}</h3>
              <p className="text-primary-600 font-medium mb-4">{role.organization}</p>
              <p className="text-gray-600 mb-6">{role.description}</p>
              
              <div className="space-y-2">
                {role.achievements.map((achievement, achIndex) => (
                  <span
                    key={achIndex}
                    className="inline-block px-3 py-1 bg-white text-gray-700 rounded-full text-sm mr-2 mb-2"
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
