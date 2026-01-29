import {useState} from 'react'

function App(){
  const [username, setUsername]=useState('')
  const onchangeUsername = event=>{
    console.log('re-render')
    setUsername(event.target.value)
  }

  return (
    <>
      <input value={username} onChange={onchangeUsername} />
    </>
  )
}
export default App