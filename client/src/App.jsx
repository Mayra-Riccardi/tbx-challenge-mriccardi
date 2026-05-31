import { useState, useEffect } from 'react'
import { Container, Form } from 'react-bootstrap'
import FilesTable from './components/FilesTable'
import { getFilesData, getFilesList } from './api/files'

function App () {
  const [data, setData] = useState([])
  const [filenames, setFilenames] = useState([])
  const [selectedFile, setSelectedFile] = useState('')

  useEffect(() => {
    getFilesList().then(setFilenames)
  }, [])

  useEffect(() => {
    getFilesData(selectedFile).then(setData)
  }, [selectedFile])

  return (
    <>
      <header className='app-header text-white py-2 px-4 mb-4 border border-dark'>
        <h4 className='m-0'>React Test App</h4>
      </header>

      <Container className='mb-4'>
        <Form.Select
          value={selectedFile}
          onChange={(e) => setSelectedFile(e.target.value)}
          className={`mb-3 ${selectedFile === '' ? 'text-muted' : ''}`}
        >
          <option value=''>Filter by file</option>
          {filenames.map(name => (
            <option key={name} value={name}>{name}</option>
          ))}
        </Form.Select>

        <FilesTable data={data} />
      </Container>
    </>
  )
}

export default App
