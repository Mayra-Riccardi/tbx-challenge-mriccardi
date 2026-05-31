import { useState, useEffect } from 'react'
import { Container } from 'react-bootstrap'
import FilesTable from './components/FilesTable'
import { getFilesData } from './api/files'

function App () {
  const [data, setData] = useState([])

  useEffect(() => {
    getFilesData().then(setData)
  }, [])

  return (
    <>
      <header className='app-header text-white py-2 px-4 mb-4 border border-dark'>
        <h4 className='m-0'>React Test App</h4>
      </header>

      <Container className='mb-4'>
        <FilesTable data={data} />
      </Container>
    </>
  )
}

export default App
