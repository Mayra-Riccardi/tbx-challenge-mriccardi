const { expect } = require('chai')
const sinon = require('sinon')
const request = require('supertest')
const app = require('../src/app')
const filesRepository = require('../src/repositories/files.repository')

describe('GET /files/data', () => {
  afterEach(() => {
    sinon.restore()
  })

  it('returns aggregated file data for successful downloads', async () => {
    sinon.stub(filesRepository, 'listFiles').resolves(['file1.csv'])
    sinon.stub(filesRepository, 'getFile').resolves(
      'file,text,number,hex\nfile1.csv,RgTya,64075909,70ad29aacf0b690b0467fe2b2767f765'
    )

    const response = await request(app).get('/files/data')

    expect(response.status).to.equal(200)
    expect(response.body).to.have.lengthOf(1)
    expect(response.body[0]).to.deep.equal({
      file: 'file1.csv',
      lines: [{
        text: 'RgTya',
        number: 64075909,
        hex: '70ad29aacf0b690b0467fe2b2767f765'
      }]
    })
  })

  it('skips files that fail to download', async () => {
    sinon.stub(filesRepository, 'listFiles').resolves(['ok.csv', 'fail.csv'])

    const getFileStub = sinon.stub(filesRepository, 'getFile')
    getFileStub.withArgs('ok.csv').resolves(
      'file,text,number,hex\nok.csv,Valid,1,70ad29aacf0b690b0467fe2b2767f765'
    )
    getFileStub.withArgs('fail.csv').rejects(new Error('Download failed'))

    const response = await request(app).get('/files/data')

    expect(response.status).to.equal(200)
    expect(response.body).to.have.lengthOf(1)
    expect(response.body[0].file).to.equal('ok.csv')
  })

  it('includes files with no valid lines as empty arrays', async () => {
    sinon.stub(filesRepository, 'listFiles').resolves(['empty.csv'])
    sinon.stub(filesRepository, 'getFile').resolves(
      'file,text,number,hex\nempty.csv,bad,notanumber,123'
    )

    const response = await request(app).get('/files/data')

    expect(response.status).to.equal(200)
    expect(response.body).to.have.lengthOf(1)
    expect(response.body[0]).to.deep.equal({
      file: 'empty.csv',
      lines: []
    })
  })

  it('returns 500 when listFiles fails', async () => {
    sinon.stub(filesRepository, 'listFiles').rejects(new Error('Upstream down'))

    const response = await request(app).get('/files/data')

    expect(response.status).to.equal(500)
    expect(response.body).to.have.property('error')
  })

  it('filters to a specific file when fileName query param is provided', async () => {
    sinon.stub(filesRepository, 'listFiles').resolves(['a.csv', 'b.csv', 'c.csv'])
    sinon.stub(filesRepository, 'getFile').resolves(
      'file,text,number,hex\nb.csv,Valid,1,70ad29aacf0b690b0467fe2b2767f765'
    )

    const response = await request(app).get('/files/data?fileName=b.csv')

    expect(response.status).to.equal(200)
    expect(response.body).to.have.lengthOf(1)
    expect(response.body[0].file).to.equal('b.csv')
  })

  it('returns 404 when requested fileName does not exist', async () => {
    sinon.stub(filesRepository, 'listFiles').resolves(['a.csv', 'b.csv'])

    const response = await request(app).get('/files/data?fileName=missing.csv')

    expect(response.status).to.equal(404)
    expect(response.body).to.have.property('error')
    expect(response.body.error).to.include('missing.csv')
  })
})
