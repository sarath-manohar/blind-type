import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Particles from '../components/Particles'
import { playTone } from '../utils/sound'

export default function Home(){
  const nav = useNavigate()
  function start(){
    playTone('start')
    nav('/game')
  }
  return (
    <div className="relative w-full max-w-5xl mx-auto py-24">
      <Particles />
      <div className="glass-card p-12 rounded-3xl shadow-neon-lg relative z-10 overflow-hidden">
        <div className="flex items-center justify-between">
          <div>
            <motion.h1 className="text-5xl md:text-6xl font-extrabold neon-text flex items-center gap-4" initial={{y:-20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.1}}>
              <span>⌨️</span>
              Blind Typing Challenge
            </motion.h1>
            <motion.p className="mt-4 text-lg text-slate-300" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>Test Your Memory & Typing Skills</motion.p>
            <div className="mt-8">
              <motion.button onClick={start} whileHover={{scale:1.03}} whileTap={{scale:0.98}} className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyber to-accent text-black font-semibold shadow-lg">START CHALLENGE</motion.button>
            </div>
          </div>
          <motion.div className="w-48 h-48 floating-icons hidden md:flex items-center justify-center" initial={{x:40,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:0.4}}>
            <div className="grid grid-cols-2 gap-3">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original-wordmark.svg" alt="React" className="w-16 h-16"/>
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original-wordmark.svg" alt="Node" className="w-16 h-16"/>
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" alt="Express" className="w-16 h-16"/>
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original-wordmark.svg" alt="MongoDB" className="w-16 h-16"/>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
