import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiAward } from 'react-icons/fi'

export default function Certifications() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const certifications = [
    {
      title: 'Deep Learning Specialization',
      issuer: 'DeepLearning.ai',
      year: '2024',
      description: 'Comprehensive program covering neural networks, CNN, RNN, and advanced deep learning techniques.',
      skills: ['Neural Networks', 'CNN', 'RNN', 'TensorFlow']
    },
    {
      title: 'Stanford Machine Learning',
      issuer: 'Coursera',
      year: '2024',
      description: 'Andrew Ng\'s renowned course covering fundamental ML algorithms and mathematical foundations.',
      skills: ['ML Algorithms', 'Linear Algebra', 'Statistics']
    },
    {
      title: 'Google Project Management',
      issuer: 'Google',
      year: '2023',
      description: 'Professional certificate in project management methodologies and leadership skills.',
      skills: ['Project Management', 'Leadership', 'Agile']
    },
    {
      title: 'Financial Markets',
      issuer: 'Yale University',
      year: '2023',
      description: 'Understanding of financial markets, investment strategies, and economic principles.',
      skills: ['Financial Analysis', 'Economics', 'Investment']
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Certifications</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-sm card-hover border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <FiAward className="text-2xl text-primary-600 mr-3" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{cert.title}</h3>
                    <p className="text-primary-600 font-medium">{cert.issuer}</p>
                  </div>
                </div>
                <span className="text-gray-500 text-sm bg-gray-100 px-2 py-1 rounded">
                  {cert.year}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{cert.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                  >
                    {skill}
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
