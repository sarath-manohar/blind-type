import React, { useEffect, useRef } from 'react'

export default function Particles(){
  const ref = useRef()
  useEffect(()=>{
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, raf
    const dots = []
    function resize(){
      w = canvas.width = canvas.clientWidth
      h = canvas.height = canvas.clientHeight
    }
    function init(){
      for(let i=0;i<60;i++) dots.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+0.6, vx:(Math.random()-0.5)*0.3, vy:(Math.random()-0.5)*0.3, hue: Math.random()*360})
    }
    function tick(){
      ctx.clearRect(0,0,w,h)
      for(const d of dots){
        d.x += d.vx; d.y += d.vy
        if(d.x<0) d.x=w
        if(d.x>w) d.x=0
        if(d.y<0) d.y=h
        if(d.y>h) d.y=0
        ctx.beginPath()
        ctx.fillStyle = `hsla(${d.hue},80%,60%,0.06)`
        ctx.arc(d.x,d.y,d.r,0,Math.PI*2)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    resize(); init(); window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  },[])
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none z-0" />
}
