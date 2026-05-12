import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../ui/button'
import { ChevronDown } from 'lucide-react'
import Threads from './Threads'

export function HeroSection() {
  const [displayedText, setDisplayedText] = useState('')
  const fullText = 'jjjm'

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id='home'
      className='relative min-h-screen flex items-center justify-center overflow-hidden'
    >
      <div className='w-full h-full absolute inset-0'>
        <Threads
          color={[0, 0.8274509803921568, 0.9490196078431372]}
          amplitude={3}
          distance={0.2}
          enableMouseInteraction
        />
      </div>

      <div className='relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='mb-8'
        >
          {/* Window */}
          <div className='bg-[#1e293b] rounded-t-lg border border-slate-700 p-3 flex items-center gap-2'>
            <div className='flex gap-1.5'>
              <div className='w-3 h-3 rounded-full bg-red-500'></div>
              <div className='w-3 h-3 rounded-full bg-yellow-500'></div>
              <div className='w-3 h-3 rounded-full bg-green-500'></div>
            </div>
            <div className='ml-4 text-slate-400 text-sm font-mono'>
              ~/portfolio/dev.tsx
            </div>
          </div>

          {/* Code */}
          <div className='bg-[#0f172a] rounded-b-lg border-x border-b border-slate-700 p-8 text-left'>
            <div className='flex gap-4 items-center'>
              <div className='text-slate-600 select-none font-mono text-md'>
                1
              </div>
              <div className='flex-1'>
                <h1 className='font-mono text-2xl sm:text-3xl md:text-4xl lg:text-5xl md:text-center'>
                  <span className='text-purple-400'>const</span>{' '}
                  <span className='text-cyan-400'>dev</span>{' '}
                  <span className='text-pink-400'>=</span>{' '}
                  <span className='text-green-400'>
                    &apos;{displayedText}
                    <span className='animate-pulse'>|</span>&apos;
                  </span>
                  <span className='text-slate-400'>;</span>
                </h1>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className='space-y-4'
        >
          <p className='text-slate-300 max-w-2xl mx-auto'>
            Building the future, one line at a time.
          </p>

          <div className='flex gap-4 justify-center items-center flex-wrap'>
            <Button
              size='lg'
              className='bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-color duration-300 hover:shadow-lg hover:shadow-cyan-500/70 hover:scale-105 will-change-transform border-0'
              onClick={() =>
                document
                  .getElementById('projects')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              View Projects
            </Button>

            <Button
              size='lg'
              variant='outline'
              className='border-slate-600 bg-transparent text-slate-200 hover:bg-slate-800/50 hover:border-violet-500 hover:text-violet-400 transition-color duration-300'
              onClick={() =>
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Get In Touch
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
