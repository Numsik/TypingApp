import { useState } from 'react'
import text1 from './text.js'



const Text = () => {
  const [shownum, setnum] = useState(0)
  function showfnc(event){
    if(event.target.value === text1[shownum]){
      console.log("Stejne pismeno")
    }
    setnum(shownum + 1)
  }

  return(<>
  <input onChange={(e) => showfnc(e)}/>
  <div className='block'>
    <span className='tady'>{text1[shownum]}</span>
    {text1.slice(shownum +1)}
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
