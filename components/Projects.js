import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiStar, FiGithub, FiExternalLink } from 'react-icons/fi'

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGitHubRepos()
  }, [])

  const fetchGitHubRepos = async () => {
    try {
      const response = await fetch('/api/github')
      const data = await response.json()
      setRepos(data)
    } catch (error) {
      console.error('Error fetching repos:', error)
      setRepos(featuredProjects)
    } finally {
      setLoading(false)
    }
  }

  const featuredProjects = [
    {
      id: 1,
      name: 'Movie Sentiment Analysis',
      description: 'Advanced sentiment analysis using DistilBERT with FastAPI backend and Next.js frontend for real-time movie review classification.',
      stargazers_count: 15,
      html_url: '#',
      topics: ['distilbert', 'fastapi', 'nextjs', 'nlp']
    },
    {
      id: 2,
      name: 'Intrusion Detection System',
      description: 'Network security system using CICIDS2017 dataset with ensemble machine learning models for real-time threat detection.',
      stargazers_count: 12,
      html_url: '#',
      topics: ['cybersecurity', 'ensemble-models', 'cicids2017']
    },
    {
      id: 3,
      name: 'Gesture-based Voice Output',
      description: 'Real-time hand gesture recognition system using CNN and MediaPipe with voice feedback for accessibility applications.',
      stargazers_count: 18,
      html_url: '#',
      topics: ['cnn', 'mediapipe', 'computer-vision', 'accessibility']
    },
    {
      id: 4,
      name: 'Stock Market Prediction',
      description: 'Financial forecasting system using scikit-learn and yFinance API for predicting stock prices with multiple ML algorithms.',
      stargazers_count: 10,
      html_url: '#',
      topics: ['scikit-learn', 'yfinance', 'financial-ml']
    },
    {
      id: 5,
      name: 'IoT Smart Street Lighting',
      description: 'Energy-efficient smart city solution using Arduino and ThingSpeak for automated street lighting based on environmental conditions.',
      stargazers_count: 8,
      html_url: '#',
      topics: ['iot', 'arduino', 'thingspeak', 'smart-city']
    }
  ]

  const displayProjects = repos.length > 0 ? repos.slice(0, 6) : featuredProjects

  return (
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent projects showcasing AI/ML, web development, and IoT solutions
          </p>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-4"></div>
                <div className="flex gap-2">
                  <div className="h-6 w-16 bg-gray-200 rounded"></div>
                  <div className="h-6 w-20 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {displayProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-sm card-hover border border-gray-100"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
                    {project.name}
                  </h3>
                  <div className="flex items-center text-gray-500">
                    <FiStar className="mr-1" />
                    <span className="text-sm">{project.stargazers_count || 0}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {(project.topics || [project.language] || ['javascript']).slice(0, 3).map((topic, topicIndex) => (
                    <span
                      key={topicIndex}
                      className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <a
                    href={project.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <FiGithub className="mr-1" />
                    View Code
                  </a>
                  {project.homepage && (
                    <a
                      href={project.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-gray-600 hover:text-gray-700"
                    >
                      <FiExternalLink className="mr-1" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <a
            href="https://github.com/ishvit23"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-300 font-medium"
          >
            <FiGithub className="mr-2" />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
