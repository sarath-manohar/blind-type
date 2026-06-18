export function playTone(type='short'){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.connect(g)
    g.connect(ctx.destination)
    if(type==='start'){
      o.frequency.value = 880
      g.gain.value = 0.02
      o.start()
      setTimeout(()=>{ o.stop(); ctx.close() }, 150)
    } else if(type==='end'){
      o.frequency.value = 220
      g.gain.value = 0.02
      o.start()
      setTimeout(()=>{ o.stop(); ctx.close() }, 300)
    } else if(type==='submit'){
      o.frequency.value = 1320
      g.gain.value = 0.02
      o.start()
      setTimeout(()=>{ o.stop(); ctx.close() }, 120)
    } else {
      o.frequency.value = 660
      g.gain.value = 0.02
      o.start()
      setTimeout(()=>{ o.stop(); ctx.close() }, 80)
    }
  }catch(e){/* ignore */}
}
