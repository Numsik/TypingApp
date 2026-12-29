import text1 from './text.js'

const TextShower = () => {
  const text = text1;
  return(<>
  <div className='block'>
    {text}
  </div>
  </>)
}
function App(){

  return(
    <>
    <TextShower/>
    </>
  )
}

export default App
