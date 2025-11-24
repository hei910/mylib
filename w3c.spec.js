import * as w3cUtils from "../w3c.js"

describe(`Test numToWords()`, () => {

  it(`Test 0`, () => {
    const result = w3cUtils.numToWords(0)
    expect(result).toStrictEqual('zero')
  })

  it(`Test 0.0`, () => {
    const result = w3cUtils.numToWords(0.0)
    expect(result).toStrictEqual('zero')
  })

  it(`Test 0.1`, () => {
    const result = w3cUtils.numToWords(0.1)
    expect(result).toStrictEqual('zero point one')
  })

  it(`Test 0.01`, () => {
    const result = w3cUtils.numToWords(0.01)
    expect(result).toStrictEqual('zero point zero one')
  })

  it(`Test 0.01001`, () => {
    const result = w3cUtils.numToWords(0.01001)
    expect(result).toStrictEqual('zero point zero one zero zero one')
  })

  it(`Test 0.012345678901`, () => {
    const result = w3cUtils.numToWords(0.012345678901)
    expect(result).toStrictEqual('zero point zero one two three four five six seven eight nine zero one')
  })

  it(`Test 10`, () => {
    const result = w3cUtils.numToWords(10)
    expect(result).toStrictEqual('ten')
  })

  it(`Test 11`, () => {
    const result = w3cUtils.numToWords(11)
    expect(result).toStrictEqual('eleven')
  })

  it(`Test 20`, () => {
    const result = w3cUtils.numToWords(20)
    expect(result).toStrictEqual('twenty')
  })

  it(`Test 21`, () => {
    const result = w3cUtils.numToWords(21)
    expect(result).toStrictEqual('twenty-one')
  })

  it(`Test 99`, () => {
    const result = w3cUtils.numToWords(99)
    expect(result).toStrictEqual('ninety-nine')
  })

  it(`Test 100`, () => {
    const result = w3cUtils.numToWords(100)
    expect(result).toStrictEqual('one hundred')
  })

  it(`Test 101`, () => {
    const result = w3cUtils.numToWords(101)
    expect(result).toStrictEqual('one hundred and one')
  })

  it(`Test 110`, () => {
    const result = w3cUtils.numToWords(110)
    expect(result).toStrictEqual('one hundred and ten')
  })

  it(`Test 111`, () => {
    const result = w3cUtils.numToWords(111)
    expect(result).toStrictEqual('one hundred and eleven')
  })

  it(`Test 1000`, () => {
    const result = w3cUtils.numToWords(1000)
    expect(result).toStrictEqual('one thousand')
  })

  it(`Test 1001`, () => {
    const result = w3cUtils.numToWords(1001)
    expect(result).toStrictEqual('one thousand and one')
  })

  it(`Test 1010`, () => {
    const result = w3cUtils.numToWords(1010)
    expect(result).toStrictEqual('one thousand and ten')
  })

  it(`Test 1020`, () => {
    const result = w3cUtils.numToWords(1020)
    expect(result).toStrictEqual('one thousand and twenty')
  })

  it(`Test 1100`, () => {
    const result = w3cUtils.numToWords(1100)
    expect(result).toStrictEqual('one thousand and one hundred')
  })

  it(`Test 1101`, () => {
    const result = w3cUtils.numToWords(1101)
    expect(result).toStrictEqual('one thousand one hundred and one')
  })

  it(`Test 100000`, () => {
    const result = w3cUtils.numToWords(100000)
    expect(result).toStrictEqual('one hundred thousand')
  })

  it(`Test 100001`, () => {
    const result = w3cUtils.numToWords(100001)
    expect(result).toStrictEqual('one hundred thousand and one')
  })

  it(`Test 100010`, () => {
    const result = w3cUtils.numToWords(100010)
    expect(result).toStrictEqual('one hundred thousand and ten')
  })

  it(`Test 100100`, () => {
    const result = w3cUtils.numToWords(100100)
    expect(result).toStrictEqual('one hundred thousand and one hundred')
  })

  it(`Test 101010`, () => {
    const result = w3cUtils.numToWords(101010)
    expect(result).toStrictEqual('one hundred one thousand and ten')
  })

  it(`Test 1000000`, () => {
    const result = w3cUtils.numToWords(1000000)
    expect(result).toStrictEqual('one million')
  })

  it(`Test 1000001`, () => {
    const result = w3cUtils.numToWords(1000001)
    expect(result).toStrictEqual('one million and one')
  })

  it(`Test 12345678901`, () => {
    const result = w3cUtils.numToWords(12345678901)
    expect(result).toStrictEqual('twelve billion three hundred forty-five million six hundred seventy-eight thousand nine hundred and one')
  })

  it(`Test 10101001001001`, () => {
    const result = w3cUtils.numToWords(10101001001001)
    expect(result).toStrictEqual('ten trillion one hundred one billion one million one thousand and one')
  })
})

describe(`Test numToWords4Chinese()`, () => {

  it(`Test 0`, () => {
    const result = w3cUtils.numToWords4Chinese(0)
    expect(result).toStrictEqual('零')
  })

  it(`Test 0.0`, () => {
    const result = w3cUtils.numToWords4Chinese(0.0)
    expect(result).toStrictEqual('零')
  })

  it(`Test 0.1`, () => {
    const result = w3cUtils.numToWords4Chinese(0.1)
    expect(result).toStrictEqual('零點一')
  })

  it(`Test 0.01`, () => {
    const result = w3cUtils.numToWords4Chinese(0.01)
    expect(result).toStrictEqual('零點零一')
  })

  it(`Test 0.01001`, () => {
    const result = w3cUtils.numToWords4Chinese(0.01001)
    expect(result).toStrictEqual('零點零一零零一')
  })

  it(`Test 0.012345678901`, () => {
    const result = w3cUtils.numToWords4Chinese(0.012345678901)
    expect(result).toStrictEqual('零點零一二三四五六七八九零一')
  })

  it(`Test 10`, () => {
    const result = w3cUtils.numToWords4Chinese(10)
    expect(result).toStrictEqual('十')
  })

  it(`Test 11`, () => {
    const result = w3cUtils.numToWords4Chinese(11)
    expect(result).toStrictEqual('十一')
  })

  it(`Test 20`, () => {
    const result = w3cUtils.numToWords4Chinese(20)
    expect(result).toStrictEqual('二十')
  })

  it(`Test 21`, () => {
    const result = w3cUtils.numToWords4Chinese(21)
    expect(result).toStrictEqual('二十一')
  })

  it(`Test 99`, () => {
    const result = w3cUtils.numToWords4Chinese(99)
    expect(result).toStrictEqual('九十九')
  })

  it(`Test 100`, () => {
    const result = w3cUtils.numToWords4Chinese(100)
    expect(result).toStrictEqual('一百')
  })

  it(`Test 101`, () => {
    const result = w3cUtils.numToWords4Chinese(101)
    expect(result).toStrictEqual('一百零一')
  })

  it(`Test 110`, () => {
    const result = w3cUtils.numToWords4Chinese(110)
    expect(result).toStrictEqual('一百一十')
  })

  it(`Test 111`, () => {
    const result = w3cUtils.numToWords4Chinese(111)
    expect(result).toStrictEqual('一百一十一')
  })

  it(`Test 1000`, () => {
    const result = w3cUtils.numToWords4Chinese(1000)
    expect(result).toStrictEqual('一千')
  })

  it(`Test 1001`, () => {
    const result = w3cUtils.numToWords4Chinese(1001)
    expect(result).toStrictEqual('一千零一')
  })

  it(`Test 1010`, () => {
    const result = w3cUtils.numToWords4Chinese(1010)
    expect(result).toStrictEqual('一千零一十')
  })

  it(`Test 1020`, () => {
    const result = w3cUtils.numToWords4Chinese(1020)
    expect(result).toStrictEqual('一千零二十')
  })

  it(`Test 1100`, () => {
    const result = w3cUtils.numToWords4Chinese(1100)
    expect(result).toStrictEqual('一千一百')
  })

  it(`Test 1101`, () => {
    const result = w3cUtils.numToWords4Chinese(1101)
    expect(result).toStrictEqual('一千一百零一')
  })

  it(`Test 100000`, () => {
    const result = w3cUtils.numToWords4Chinese(100000)
    expect(result).toStrictEqual('十萬')
  })

  it(`Test 100001`, () => {
    const result = w3cUtils.numToWords4Chinese(100001)
    expect(result).toStrictEqual('十萬零一')
  })

  it(`Test 100010`, () => {
    const result = w3cUtils.numToWords4Chinese(100010)
    expect(result).toStrictEqual('十萬零一十')
  })

  it(`Test 100100`, () => {
    const result = w3cUtils.numToWords4Chinese(100100)
    expect(result).toStrictEqual('十萬零一百')
  })

  it(`Test 101010`, () => {
    const result = w3cUtils.numToWords4Chinese(101010)
    expect(result).toStrictEqual('十萬零一千零一十')
  })

  it(`Test 1000000`, () => {
    const result = w3cUtils.numToWords4Chinese(1000000)
    expect(result).toStrictEqual('一百萬')
  })

  it(`Test 1000001`, () => {
    const result = w3cUtils.numToWords4Chinese(1000001)
    expect(result).toStrictEqual('一百萬零一')
  })

  it(`Test 12345678901`, () => {
    const result = w3cUtils.numToWords4Chinese(12345678901)
    expect(result).toStrictEqual('一百二十三億零四千五百六十七萬零八千九百零一')
  })

  it(`Test 10101001001001`, () => {
    const result = w3cUtils.numToWords4Chinese(10101001001001)
    expect(result).toStrictEqual('十兆零一千零一十億零一百萬零一千零一')
  })

  it(`Test 100010000`, () => {
    const result = w3cUtils.numToWords4Chinese(100010000)
    expect(result).toStrictEqual('一億零一萬')
  })

  it(`Test 1000100010000`, () => {
    const result = w3cUtils.numToWords4Chinese(1000100010000)
    expect(result).toStrictEqual('一兆零一億零一萬')
  })
})

describe('Test getW3cNum()', () => {

  beforeEach(() => {
    global.window = {
      defaultLanguage: 'en'
    }
  })

  afterEach(() => {
    delete global.window
  })

  it(`Test en`, () => {
    const result = w3cUtils.getW3cNum(10, 'en')
    expect(result).toStrictEqual('ten')
  })

  it(`Test en (without arg)`, () => {
    const result = w3cUtils.getW3cNum(10)
    expect(result).toStrictEqual('ten')
  })

  it(`Test zh-HK`, () => {
    const result = w3cUtils.getW3cNum(10000, 'zh-HK')
    expect(result).toStrictEqual('一萬')
  })

  it(`Test zh-CN`, () => {
    const result = w3cUtils.getW3cNum(10000, 'zh-CN')
    expect(result).toStrictEqual('一万')
  })
})