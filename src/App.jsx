import { useState } from 'react'
import text1 from './text.js'

//udelat minutovy casovac 
// nejakou basic stranku 
// udelat nejak pocitani toho wpm 
// a taky graf toho jak to vypada

const Text = () => {
  const [inputPlayer, setInputPlayer] = useState("")
  const [guess, setGuesses] = useState({wins: 0,loss: 0})
  const length = inputPlayer.length
  function showfnc(event){
    setInputPlayer(event.target.value)
  }

  return(<>
  <input onChange={(e) => showfnc(e)} className='schovany' autoFocus onBlur={(e) => e.target.focus()}/>
  <div className='block'>
    {text1.slice(0,length).split("").map((char,i) => {
      if(char === inputPlayer[i]){
        setGuesses({...guess, wins: guess.wins + 1})
        return <span key={i} className='dobre'>{char}</span>
      }else{
        setGuesses({...guess, loss: guess.loss + 1})
        return <span key={i} className='spatne'>{char}</span>
      }
  })}
    <span className='tady'>{text1[length]}</span>
    {text1.slice(length +1)}
  </div>
  </>)
}
function App(){

  return(
    <>

    <Text/>
    </>
  )
}

export default App
