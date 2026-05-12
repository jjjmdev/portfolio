import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

interface TechStackProps {
  name: string
  icon: {
    link: string
    height: number
    width: number
  }
  color: string
}

const defaultSize = {
  height: 40,
  width: 40,
}

const techStack: TechStackProps[] = [
  {
    name: 'React',
    icon: {
      ...defaultSize,
      link: '/Icons/ReactJS.png',
    },
    color: 'from-cyan-400 to-blue-500',
  },
  {
    name: 'NodeJS',
    icon: {
      ...defaultSize,
      link: '/Icons/NodeJS.png',
    },
    color: 'from-green-400 to-emerald-500',
  },
  {
    name: 'MongoDB',
    icon: {
      ...defaultSize,
      link: '/Icons/MongoDB.png',
    },
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'Express',
    icon: {
      ...defaultSize,
      link: '/Icons/Express.png',
    },
    color: 'from-gray-400 to-gray-500',
  },
  {
    name: 'NextJS',
    icon: {
      ...defaultSize,
      link: '/Icons/NextJS.png',
    },
    color: 'from-slate-700 to-slate-900',
  },
  {
    name: 'TypeScript',
    icon: {
      ...defaultSize,
      link: '/Icons/TypeScript.png',
    },
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Tailwind',
    icon: {
      ...defaultSize,
      link: '/Icons/Tailwind.png',
    },
    color: 'from-cyan-400 to-teal-500',
  },
  {
    name: 'PostgreSQL',
    icon: {
      ...defaultSize,
      link: '/Icons/PostgreSQL.png',
    },
    color: 'from-blue-400 to-blue-600',
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section
      id='about'
      className='py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-[#0a0e1a] to-[#111827] relative overflow-hidden'
    >
      <div ref={ref} className='max-w-6xl mx-auto relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView && { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className='flex items-center gap-3 mb-6 text-cyan-400'>
            <span className='font-mono'>{'<'}</span>
            <h2>About</h2>
            <span className='font-mono'>{'/>'}</span>
          </div>

          <div className='grid md:grid-cols-2 gap-12 items-start '>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView && { opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='space-y-4'
            >
              <div className='bg-slate-900/50 p-6 rounded-lg border border-slate-700/50 backdrop-blur-sm'>
                <p className='text-slate-300 leading-relaxed'>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Adipisci quaerat, cumque sed, ab minus rerum tempora esse,
                  officiis doloremque magnam corrupti perspiciatis iure dicta
                  quidem suscipit temporibus unde iusto numquam.
                </p>
                <p className='text-slate-300 leading-relaxed mt-4'>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Deserunt, est.
                </p>
              </div>

              <div className='flex items-center gap-3 px-4 py-2 bg-slate-900/50 rounded border border-slate-700/50 w-fit'>
                <div className='w-2 h-2 rounded-full bg-green-400 animate-pulse'></div>
                <span className='text-slate-400 font-mono text-sm'>
                  Available for new projects
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView && { opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className='text-slate-200 mb-6 font-mono'>Tech Stack</h3>
              <div className='grid grid-cols-3 sm:grid-cols-4 gap-4'>
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView && { opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.2,
                      opacity: { delay: 0.5 + index * 0.1 },
                    }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className='group relative'
                  >
                    <div className='bg-linear-to-br from-slate-800/80 to-slate-900/80 p-4 rounded-lg border border-slate-700/50 backdrop-blur-sm flex flex-col items-center justify-center aspect-square hover:border-cyan-500/50 transition-all duration-300'>
                      <div className='text-3xl mb-2'>
                        <Image
                          src={tech.icon.link}
                          alt={tech.name}
                          height={tech.icon.height}
                          width={tech.icon.width}
                        />
                      </div>
                      <div className='text-xs text-slate-400 text-center font-mono'>
                        {tech.name}
                      </div>

                      <div
                        className={`absolute inset-0 rounded-lg bg-linear-to-br ${tech.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`}
                      ></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
