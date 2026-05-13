import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { Button } from '../ui/button'

interface BlogPostsProps {
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
}

const blogPosts: BlogPostsProps[] = [
  {
    title: 'Building Scalable APIs with Node.js and Express',
    excerpt:
      'Learn how to build robust and scalable APIs using Node.js and Express.js',
    date: 'January 01, 2025',
    readTime: '5 min read',
    category: 'Backend',
  },
  {
    title: 'Mastering React Hooks: A Deep Dive',
    excerpt:
      'Explore the power of React Hooks and how they can simplify your component logic',
    date: 'November 15, 2025',
    readTime: '8 min read',
    category: 'Frontend',
  },
  {
    title: 'Database Design Patterns for Modern Applications',
    excerpt:
      'Learn about normalization, denormalization, and when to use each approach',
    date: 'December 10, 2025',
    readTime: '6 min read',
    category: 'Database',
  },
  {
    title: 'State Management in React Applications',
    excerpt:
      'Compare different state management solutions and choose the right one for your project',
    date: 'January 20, 2026',
    readTime: '7 min read',
    category: 'Frontend',
  },
]

export function BlogSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      id='blog'
      className='py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-[#0a0e1a] to-[#111827] relative overflow-hidden'
    >
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl' />
      <div ref={ref} className='max-w-7xl mx-auto relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView && { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className='mb-12'
        >
          <div className='flex items-center gap-3 mb-6 font-mono'>
            <span className='text-blue-400'>{'</'}</span>
            <span className='text-blue-400'>Blog & Thoughts</span>
            <span className='text-blue-400'>{'>'}</span>
          </div>
          <p className='text-slate-400 max-w-2xl'>
            Sharing insights, tutorials, and thoughts on web development and
            technology.
          </p>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-6'>
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView && { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className='group cursor-pointer'
            >
              <div className='bg-linear-to-br from-slate-800/50 to-slate-900/50 rounded-lg border border-slate-700/50 p-6 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 h-full flex flex-col'>
                {/* Category badge */}
                <div className='flex items-center justify-between mb-4'>
                  <span className='px-3 py-1 text-xs font-mono bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20'>
                    {post.category}
                  </span>

                  <div className='flex items-center gap-4 text-slate-500 text-xs'>
                    <div className='flex items-center gap-1'>
                      <span>{post.date}</span>
                      <Calendar className='w-3 h-3 ml-1' />
                    </div>
                    <div className='flex items-center gap-1'>
                      <span>{post.readTime}</span>
                      <Clock className='w-3 h-3 ml-1' />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className='flex-1 space-y-3 mb-4'>
                  <h3 className='text-slate-100 group-hover:text-blue-400 transition-colors duration-300'>
                    {post.title}
                  </h3>
                  <p className='text-slate-400 text-sm leading-relaxed'>
                    {post.excerpt}
                  </p>
                </div>

                {/* Read More */}
                <Button
                  variant='ghost'
                  className='w-full justify-between text-slate-400 hover:text-blue-400 hover:bg-blue-500/5 transition-all duration-300 group/btn'
                >
                  <span>Read article</span>
                  <ArrowRight className='w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300' />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView && { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className='mt-8 text-center'
        >
          <Button
            variant='outline'
            size='lg'
            className='border-slate-600 text-slate-300 hover:bg-blue-500/10 hover:border-blue-500 hover:text-blue-400 transition-all duration-300 bg-transparent'
          >
            View All Articles <ArrowRight className='w-4 h-4 ml-2' />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
