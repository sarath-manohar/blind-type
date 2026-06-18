const TOPICS = [
  'React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'APIs', 'Authentication', 'Git', 'GitHub', 'Deployment', 'Full Stack Development', 'MERN', 'Components', 'Hooks', 'State Management'
]

function randInt(min, max){
  return Math.floor(Math.random()*(max-min+1))+min
}

function makeSentence(){
  const words = []
  const count = randInt(10,12)
  const pool = TOPICS.concat(['performance','routing','middleware','schema','collections','async','await','hooks','context','virtual DOM','render'])
  for(let i=0;i<count;i++){
    const w = pool[Math.floor(Math.random()*pool.length)]
    words.push(w.replace(/\./g,''))
  }
  const sentence = words.join(' ') + '.'
  return sentence
}

function makeWordCloud(){
  const count = randInt(10,15)
  const pool = TOPICS.concat(['REST','GraphQL','JWT','CI/CD','Docker','Testing','ES6','Promises','Async','CRUD'])
  const chosen = []
  while(chosen.length < count){
    const w = pool[Math.floor(Math.random()*pool.length)]
    if(!chosen.includes(w)) chosen.push(w)
  }
  return chosen.join('  ')
}

export function getRandomContent(){
  if(Math.random() < 0.5){
    return { type: 'sentence', text: makeSentence() }
  }
  return { type: 'words', text: makeWordCloud() }
}

export function splitWords(text){
  return text.replace(/[.,!?]/g,'').trim().split(/\s+/).filter(Boolean)
}
