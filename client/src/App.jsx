import { useState, useEffect } from 'react'
import { Container, Form, Spinner, Alert } from 'react-bootstrap'
import FilesTable from './components/FilesTable'
import { getFilesData, getFilesList } from './api/files'

function App () {
  const [data, setData] = useState([])
  const [filenames, setFilenames] = useState([])
  const [selectedFile, setSelectedFile] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getFilesList()
      .then(setFilenames)
      .catch(err => setError(err.message))
  }, [])

  useEffect(() => {
    setLoading(true)
    setError(null)
    getFilesData(selectedFile)
      .then(json => {
        setData(json)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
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

        {loading && (
          <div
            className='d-flex justify-content-center align-items-center'
            style={{ minHeight: '50vh' }}
          >
            <Spinner
              animation='border'
              className='spinner-coral'
              role='status'
            >
              <span className='visually-hidden'>Loading...</span>
            </Spinner>
          </div>
        )}

        {error && (
          <Alert variant='danger'>
            Error: {error}
          </Alert>
        )}

        {!loading && !error && <FilesTable data={data} />}
      </Container>
    </>
  )
}

export default App
