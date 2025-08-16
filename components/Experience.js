import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiBriefcase, FiCalendar } from 'react-icons/fi'

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const experiences = [
    {
      title: 'AI Research Intern',
      company: 'Labentix',
      period: '2025',
      description: 'Developed LLM-integrated data analyst agents using FastAPI, Streamlit, and Together.ai. Focused on creating intelligent systems for automated data analysis and insights generation.',
      skills: ['LLM Integration', 'FastAPI', 'Streamlit', 'Together.ai']
    },
    {
      title: 'AI/ML Innovation Intern',
      company: 'AICTE/Shell',
      period: '2025',
      description: 'Worked on energy sector innovation projects combining AI/ML technologies with sustainable energy solutions.',
      skills: ['AI/ML', 'Energy Innovation', 'Sustainability']
    },
    {
      title: 'AI/ML + Cloud Intern',
      company: 'AICTE/IBM SkillsBuild – Edunet Foundation',
      period: '2025',
      description: 'Gained hands-on experience with cloud platforms and AI/ML deployment strategies, focusing on scalable solutions.',
      skills: ['Cloud Computing', 'AI/ML Deployment', 'IBM Cloud']
    },
    {
      title: 'Subject Matter Expert',
      company: 'Vedantu',
      period: '2023-2024',
      description: 'Provided expertise in computer science subjects, helping students understand complex technical concepts.',
      skills: ['Teaching', 'Computer Science', 'Mentoring']
    },
    {
      title: 'Volunteer',
      company: 'Safe City Project',
      period: '2021',
      description: 'Volunteered as an intern, contributing to projects and initiatives while gaining hands-on experience in teamwork and leadership.',
      skills: ['Volunteering', 'Teamwork', 'Leadership']
    }
  ]

  return (
    <section id="experience" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Experience & Internships</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative pl-8 pb-12 border-l-2 border-primary-200 last:border-l-0 last:pb-0"
            >
              <div className="absolute -left-3 top-0 w-6 h-6 bg-primary-600 rounded-full"></div>
              
              <div className="bg-gray-50 rounded-lg p-6 card-hover">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                    <div className="flex items-center text-primary-600 font-medium">
                      <FiBriefcase className="mr-2" />
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex items-center text-gray-500 mt-2 md:mt-0">
                    <FiCalendar className="mr-2" />
                    {exp.period}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{exp.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.skills?.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
