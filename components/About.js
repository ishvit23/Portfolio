import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Me</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I'm a passionate B.Tech Computer Science student at NIIT University with a deep focus on 
              <span className="text-primary-600 font-semibold"> Artificial Intelligence and Machine Learning</span>. 
              My expertise spans across AI/ML, Deep Learning, and full-stack web development.
            </p>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I specialize in solving real-world problems through innovative technology solutions, 
              combining theoretical knowledge with practical implementation. My experience includes 
              working with cutting-edge technologies like LLMs, computer vision, and cloud platforms.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Beyond technical skills, I'm actively involved in leadership roles including 
              <span className="text-primary-600 font-semibold"> Vice-Captain at NIIT University</span>, 
              Fest Organizer for Ingenuity, and Gym Coordinator, demonstrating my commitment to 
              both technical excellence and community building.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { label: 'AI/ML Projects', value: '10+' },
              { label: 'Internships', value: '5+' },
              { label: 'Certifications', value: '4+' },
              { label: 'Leadership Roles', value: '3+' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
