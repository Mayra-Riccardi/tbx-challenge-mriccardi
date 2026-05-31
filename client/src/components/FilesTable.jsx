import { Table } from 'react-bootstrap'

function FilesTable ({ data }) {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th className='thead-divider'>File Name</th>
          <th className='thead-divider'>Text</th>
          <th className='thead-divider'>Number</th>
          <th className='thead-divider'>Hex</th>
        </tr>
      </thead>
      <tbody>
        {data.flatMap(file =>
          file.lines.map((line, index) => (
            <tr key={`${file.file}-${index}`}>
              <td>{file.file}</td>
              <td>{line.text}</td>
              <td>{line.number}</td>
              <td>{line.hex}</td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  )
}

export default FilesTable
