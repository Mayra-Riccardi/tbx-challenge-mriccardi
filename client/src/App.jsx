import { useState, useEffect } from 'react'
import { getFilesData } from './api/files'

function App () {
  const [data, setData] = useState([])

  useEffect(() => {
    getFilesData().then(setData)
  }, [])

  return (
    <div>
      <h1>React App</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}

export default App
