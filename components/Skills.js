import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  SiPython, SiJavascript, SiReact, SiNextdotjs, SiFastapi, 
  SiStreamlit, SiDocker, SiGit, SiTensorflow, SiScikitlearn 
} from 'react-icons/si'

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Python', icon: SiPython, color: 'text-blue-600' },
        { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-500' },
      ]
    },
    {
      title: 'ML/AI Frameworks',
      skills: [
        { name: 'Scikit-learn', icon: SiScikitlearn, color: 'text-orange-500' },
        { name: 'TensorFlow', icon: SiTensorflow, color: 'text-orange-600' },
        { name: 'Transformers', icon: null, color: 'text-purple-600' },
        { name: 'MediaPipe', icon: null, color: 'text-green-600' },
      ]
    },
    {
      title: 'Web Frameworks',
      skills: [
        { name: 'FastAPI', icon: SiFastapi, color: 'text-teal-600' },
        { name: 'Next.js', icon: SiNextdotjs, color: 'text-black' },
        { name: 'React', icon: SiReact, color: 'text-blue-500' },
        { name: 'Streamlit', icon: SiStreamlit, color: 'text-red-500' },
      ]
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'Docker', icon: SiDocker, color: 'text-blue-600' },
        { name: 'Git', icon: SiGit, color: 'text-orange-600' },
        { name: 'HuggingFace', icon: null, color: 'text-yellow-500' },
        { name: 'Together.ai', icon: null, color: 'text-purple-500' },
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Skills & Technologies</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              className="bg-gray-50 rounded-lg p-6"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
                {category.title}
              </h3>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white transition-colors"
                  >
                    {skill.icon ? (
                      <skill.icon className={`text-2xl ${skill.color}`} />
                    ) : (
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-r from-primary-400 to-primary-600`}></div>
                    )}
                    <span className="text-gray-700 font-medium">{skill.name}</span>
                  </div>
                ))}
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
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Core Competencies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Machine Learning', 'Deep Learning', 'Natural Language Processing',
              'Computer Vision', 'Data Analysis', 'API Development',
              'Cloud Computing', 'IoT Solutions', 'Full-Stack Development'
            ].map((competency, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-medium"
              >
                {competency}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
