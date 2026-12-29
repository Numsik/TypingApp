import { useState } from 'react'
import text1 from './text.js'



const Text = () => {
  const [inputPlayer, setInputPlayer] = useState("")
  const length = inputPlayer.length
  function showfnc(event){
    setInputPlayer(event.target.value)
  }

  return(<>
  <input onChange={(e) => showfnc(e)} className='schovany' autoFocus onBlur={(e) => e.target.focus()}/>
  <div className='block'>
    {text1.slice(0,length).split("").map((char,i) => {
      if(char === inputPlayer[i]){
        return <span key={i} className='dobre'>{char}</span>
      }else{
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
