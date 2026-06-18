import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { playTone } from '../utils/sound'

export default function Result(){
  const { state } = useLocation()
  const navigate = useNavigate()
  useEffect(()=>{ playTone('submit') },[])
  if(!state) return (
    <div className="p-8">No result data. <button onClick={()=>navigate('/')} className="underline">Home</button></div>
  )
  const { original, typed, correct, total, accuracy } = state

  function badge(){
    if(accuracy>=95) return {emoji:'🥷', title:'Blind Typing Ninja'}
    if(accuracy>=80) return {emoji:'⚡', title:'MERN Warrior'}
    if(accuracy>=60) return {emoji:'🚀', title:'Future Full Stack Developer'}
    return {emoji:'💻', title:'Keep Practicing'}
  }
  const b = badge()

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="w-full max-w-4xl mx-auto p-8 glass-card rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Results</h2>
        <div className="text-right">
          <div className="text-3xl font-bold">{accuracy}%</div>
          <div className="text-sm text-slate-300">{b.emoji} {b.title}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 rounded-lg bg-black/20">
          <h3 className="font-medium">Original Text</h3>
          <p className="mt-2 text-sm whitespace-pre-wrap">{original}</p>
        </div>
        <div className="p-4 rounded-lg bg-black/20">
          <h3 className="font-medium">Your Text</h3>
          <p className="mt-2 text-sm whitespace-pre-wrap">{typed}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div>
          <div><strong>Correct Words:</strong> {correct}</div>
          <div><strong>Total Words:</strong> {total}</div>
        </div>
        <div>
          <button onClick={()=>navigate('/game')} className="px-4 py-2 rounded-md bg-gradient-to-r from-cyber to-accent mr-2">Play Again</button>
          <button onClick={()=>navigate('/')} className="px-4 py-2 rounded-md border border-white/10">Home</button>
        </div>
      </div>
    </motion.div>
  )
}
