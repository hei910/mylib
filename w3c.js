import moment from 'moment'
import { dp } from './number'
import { t } from './i18n'

export const numToWords = num => {
  const magtitudes = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion']
  const ones = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

  const breakDownIntoMagtitudeGp = (numStr, accumulate = []) => {
    accumulate.unshift(+numStr % 1000)
    if (+numStr >= 1000) breakDownIntoMagtitudeGp(Math.floor(+numStr / 1000), accumulate)
    return accumulate
  }

  const getWordsUnderThousand = num => {
    const result = []
    if (num >= 1000) {
      throw 'Cannot handle numbers >= 1000'
    } 
    if (num >= 100) {
      // Handle hunderds (1000 > x >= 100)
      const hundredVal = Math.floor(num / 100)
      num -= hundredVal * 100
      result.push(ones[hundredVal], 'hundred')
    }
    if (num > 20) {
      // Handle tens (100 > x >= 20)
      let word = ''
      const tensVal = Math.floor(num / 10)
      word += tens[tensVal]
      num -= tensVal * 10
      if (num) word += '-' + ones[num]
      result.push(word)
    } else if (num) {
      // Handle ones (x < 20)
      result.push(ones[num])
    }
    return result
  }

  const getWordsInDecimal = decimalStr => {
    const digitArr = decimalStr.split('')
    const wordArr = digitArr.map(digit => ones[digit])
    return wordArr
  }

  const addAndWord = words => {
    for (let i = 1; i < words.length; i++) {
      const currWord = words[words.length - i]
      if (
        words[words.length - i - 1] && (
          currWord.includes('-') ||
          ones.includes(currWord)
        )
      ) {
        words.splice(-i, 0, 'and')
        break
      }
    }
    return words
  }

  const [integerStr, decimalStr] = num.toString().split('.')
  const integerWords = breakDownIntoMagtitudeGp(integerStr)
    .map((fragment, idx, arr) => {
      if (!fragment) return ''
      const words = getWordsUnderThousand(+fragment)
      const magtitudeWord = magtitudes[arr.length - idx - 1]
      if (magtitudeWord) words.push(magtitudeWord)
      return words
    })
    .flat()
    .filter(word => word)
  if (!integerWords.length) integerWords.push(ones[0])
  addAndWord(integerWords)
  const decimalWords = decimalStr ? ['point', ...getWordsInDecimal(decimalStr)] : []
  return [...integerWords, ...decimalWords].join(' ')
}

export const numToWords4Chinese = (num, isSimplied = false) => {
  const magtitudes = !isSimplied
    ? ['', '十', '百', '千', '萬', '億', '兆']
    : ['', '十', '百', '千', '万', '亿', '兆']
  const ones = !isSimplied
    ? ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
    : ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
  const minMagtitudeCapIdx = 4

  const breakDownIntoMagtitudeGp = (numStr, accumulate = []) => {
    accumulate.unshift(+numStr % 10000)
    if (+numStr >= 10000) breakDownIntoMagtitudeGp(Math.floor(+numStr / 10000), accumulate)
    return accumulate
  }

  const getWords = num => {
    const splits = num.toString().split('')
    const converts = splits.map((numStr, idx, arr) => {
      if (!+numStr) return ''
      const magtitudeIdx = arr.length - idx - 1
      // const is10to19 = magtitudeIdx === 1 && +numStr === 1 && arr.length === 2
      // const digit = !is10to19 ? ones[+numStr] : ''
      const digit = ones[+numStr]
      return digit + magtitudes[magtitudeIdx]
    })
    return converts
  }

  const getWordsInDecimal = decimalStr => {
    const digitArr = decimalStr.split('')
    const wordArr = digitArr.map(digit => ones[digit])
    return wordArr
  }

  const [integerStr, decimalStr] = num.toString().split('.')
  const integerWords = breakDownIntoMagtitudeGp(integerStr)
    .map((fragment, idx, arr) => {
      if (!fragment) return ''
      const words = getWords(fragment)
      if (idx !== arr.length - 1) {
        const magtitudeIdx = minMagtitudeCapIdx + arr.length - idx - 2
        const magtitudeWord = magtitudes[magtitudeIdx]
        if (magtitudeWord) words.push(magtitudeWord)
        }
      if (idx && fragment < 10000) words.unshift('')
      return words
    })
    .flat()
    .reduce((acc, currWord, idx, arr) => {
      const isMagtitudePartition = word => word.length === 1 && magtitudes.includes(word)
      const nextWord = arr[idx + 1]
      const prevWord = arr[idx - 1]
      if (currWord) {
        acc.push(currWord) 
        if (isMagtitudePartition(currWord) && !prevWord && nextWord) {
          acc.push(ones[0])
        }
      } else {
        if (nextWord && !isMagtitudePartition(nextWord) && prevWord != ones[0]) {
          acc.push(ones[0])
        }
      }
      return acc
    }, [])
    .filter(word => word)
  if (integerWords[0] === ones[1] + magtitudes[1]) integerWords[0] = magtitudes[1]
  if (!integerWords.length) integerWords.push(ones[0])
  const decimalWords = decimalStr ? ['點', ...getWordsInDecimal(decimalStr)] : []
  return [...integerWords, ...decimalWords].join('')
}

/**
 * 
 * @param {number} num 
 * @param {'en' | 'zh-HK' | 'zh-CN'} [lang] 
 * @returns {string}
 */
export const getW3cNum = (num, lang) => {
  // if (num >= 1000000000) throw 'Number cannot exceed 1000000000'
  if (!lang) lang = window.defaultLanguage || 'en'
  return lang === 'en' ? numToWords(num) : numToWords4Chinese(num, lang === 'zh-CN')
}

/** 
 * @param {String} ccy
 * @returns {String}
*/
export const getW3cCcy = ccy => {
  return ccy ? t('VIEW_BALANCE.CURRENCY_W3C.' + ccy.toUpperCase()) : ''
}

/**
 * @param {Number} amount 
 * @param {String} ccy 
 * @returns {String}
 */
export const getW3cAmt = (amount, ccy) => {
  const decimal = ccy !== 'JPY' ? 2 : 0
  return `${getW3cCcy(ccy)} ${getW3cNum(dp(amount || 0, decimal))}`
}

/**
 * @param {Number} amount 
 * @param {String} ccy 
 * @returns {String}
 */
export const getW3cBal = (amount, ccy) => {
  return `${t('VIEW_BALANCE.AVAILABLE_BALANCE')}, ${getW3cAmt(amount, ccy)}`
}

/**
 * @param {String} acctNo 
 * @returns {String}
 */
export const getW3cAcctNo = acctNo => {
  if (!acctNo) return ''
  const lang = window.defaultLanguage || 'en'
  const label = ({
    en: 'Account Number',
    'zh-HK': '戶口號碼',
    'zh-CN': '户口号码',
  })
  const digitMap = {
    en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
    'zh-HK': ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'],
    'zh-CN': ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']
  }
  const words = acctNo.split('').map(numStr => digitMap[lang][+numStr]).join(lang === 'en' ? ' ' : '')
  return `${label[lang]}, ${words}`
}

/**
 * @param {String} date // only accept DD/MM/YYYY or YYYY-MM-DD
 * @returns {String}
 */
export const getW3cDate = date => {
  return moment(date).locale(window.defaultLanguage).format('LL')
}

/**
 * @param {String} dateTime // only accept DD/MM/YYYY or YYYY-MM-DD
 * @returns {String}
 */
export const getW3cDateTime = dateTime => {
  return moment(dateTime).locale(window.defaultLanguage).format('LLL')
}
