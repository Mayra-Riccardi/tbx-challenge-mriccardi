const { expect } = require('chai')
const { parseCSV } = require('../src/utils/csvParser')

describe('parseCSV', () => {
  it('returns an empty array when input is empty', () => {
    expect(parseCSV('')).to.deep.equal([])
  })

  it('returns an empty array when input is only whitespace', () => {
    expect(parseCSV('   \n\n  ')).to.deep.equal([])
  })

  it('returns an empty array when header has fewer than 4 columns', () => {
    const csv = 'file,text,number\nfile1.csv,a,1'
    expect(parseCSV(csv)).to.deep.equal([])
  })

  it('parses a valid line into { text, number, hex } (without file)', () => {
    const csv = 'file,text,number,hex\nfile1.csv,RgTya,64075909,70ad29aacf0b690b0467fe2b2767f765'
    const result = parseCSV(csv)

    expect(result).to.have.lengthOf(1)
    expect(result[0]).to.deep.equal({
      text: 'RgTya',
      number: 64075909,
      hex: '70ad29aacf0b690b0467fe2b2767f765'
    })
    expect(result[0]).to.not.have.property('file')
  })

  it('discards lines with fewer than 4 columns', () => {
    const csv = [
      'file,text,number,hex',
      'file1.csv,onlythree,1',
      'file1.csv,RgTya,64075909,70ad29aacf0b690b0467fe2b2767f765'
    ].join('\n')

    const result = parseCSV(csv)
    expect(result).to.have.lengthOf(1)
    expect(result[0].text).to.equal('RgTya')
  })

  it('discards lines with more than 4 columns', () => {
    const csv = 'file,text,number,hex\nfile1.csv,a,1,abc...,extra'
    expect(parseCSV(csv)).to.deep.equal([])
  })

  it('discards lines where number is not numeric', () => {
    const csv = 'file,text,number,hex\nfile1.csv,RgTya,notanumber,70ad29aacf0b690b0467fe2b2767f765'
    expect(parseCSV(csv)).to.deep.equal([])
  })

  it('discards lines where hex has wrong length', () => {
    const csv = 'file,text,number,hex\nfile1.csv,RgTya,123,70ad29'
    expect(parseCSV(csv)).to.deep.equal([])
  })

  it('discards lines where hex contains non-hex characters', () => {
    const csv = 'file,text,number,hex\nfile1.csv,RgTya,123,zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz'
    expect(parseCSV(csv)).to.deep.equal([])
  })

  it('keeps valid lines and discards invalid ones in a mixed CSV', () => {
    const csv = [
      'file,text,number,hex',
      'file1.csv,RgTya,64075909,70ad29aacf0b690b0467fe2b2767f765',
      'file1.csv,bad,notanumber,123',
      'file1.csv,AtjW,6,d33a8ca5d36d3106219f66f939774cf5',
      'file1.csv,toofewcols',
      'file1.csv,valid,42,abcdefabcdefabcdefabcdefabcdefab'
    ].join('\n')

    const result = parseCSV(csv)
    expect(result).to.have.lengthOf(3)
    expect(result.map(r => r.text)).to.deep.equal(['RgTya', 'AtjW', 'valid'])
  })
})
