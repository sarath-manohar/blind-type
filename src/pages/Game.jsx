import React, { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Particles from '../components/Particles'
import TimerCircle from '../components/TimerCircle'
import { getRandomContent, splitWords } from '../utils/content'
import { playTone } from '../utils/sound'
import confetti from 'canvas-confetti'

export default function Game(){
  const navigate = useNavigate()
  const [content, setContent] = useState(()=>getRandomContent())
  const [seconds, setSeconds] = useState(45)
  const [phase, setPhase] = useState('memorize') // memorize, typing
  const [typed, setTyped] = useState('')
  const intervalRef = useRef()

  useEffect(()=>{
    setContent(getRandomContent())
    setSeconds(45)
    setPhase('memorize')
    playTone('start')
  },[])

  useEffect(()=>{
    if(phase !== 'memorize') return
    intervalRef.current = setInterval(()=>{
      setSeconds(s=>{
        if(s<=1){
          clearInterval(intervalRef.current)
          setPhase('typing')
          playTone('end')
          return 0
        }
        return s-1
      })
    },1000)
    return ()=> clearInterval(intervalRef.current)
  },[phase])

  useEffect(()=>{
    if(phase==='typing'){
      // fade out handled by motion; focus textarea
      const el = document.getElementById('typingArea')
      if(el) el.focus()
    }
  },[phase])

  function handleSubmit(){
    playTone('submit')
    const originalWords = splitWords(content.text)
    const typedWords = splitWords(typed)
    let correct = 0
    for(let i=0;i<originalWords.length;i++){
      if(originalWords[i] && typedWords[i] && originalWords[i].toLowerCase() === typedWords[i].toLowerCase()) correct++
    }
    const total = originalWords.length
    const accuracy = Math.round((correct/total)*100)
    if(accuracy>=90){
      confetti({particleCount:120,spread:140,origin:{y:0.3}})
    }
    navigate('/result',{state:{original:content.text, typed, correct, total, accuracy}})
  }

  function handleReset(){ setTyped('') }

  return (
    <div className="relative w-full max-w-4xl mx-auto py-12">
      <Particles />
      <div className="glass-card p-8 rounded-2xl shadow-neon-lg relative z-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Memorize the content</h2>
          <TimerCircle secondsLeft={seconds} total={45} />
        </div>

        <motion.div className="mt-8 p-6 rounded-xl border border-white/5"
          initial={{opacity:0,y:10}}
          animate={{opacity: phase==='memorize'?1:0, y: phase==='memorize'?0:-10}}
          transition={{duration:0.6}}
        >
          <p className="text-lg leading-relaxed">{content.text}</p>
        </motion.div>

        {phase === 'typing' && (
          // <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.1}} className="mt-6">
          //   <h3 className="text-xl font-semibold">Now Type What You Remember</h3>
          //   <textarea id="typingArea" value={typed} onChange={e=>setTyped(e.target.value)} rows={8} className="w-full mt-3 p-4 rounded-lg bg-black/20 border border-white/6 text-white outline-none" placeholder="Type here..." />
          //   <div className="mt-4 flex gap-3">
          //     <button onClick={handleSubmit} className="px-4 py-2 rounded-md bg-gradient-to-r from-cyber to-accent font-semibold">Submit</button>
          //     <button onClick={handleReset} className="px-4 py-2 rounded-md border border-white/10">Reset</button>
          //   </div>
          // </motion.div>
          <div>Now Your Turn</div>
        )}
      </div>
    </div>
  )
}
