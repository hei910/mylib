import { RpcOptions } from '../types/rpc'
import { log, logErr } from './misc'

export class Cancellable extends Promise {
  constructor(executor) {
    let cancel
    super((resolve, reject) => {
      executor(resolve, reject)
      cancel = reject
    })
    this.cancel = () => {
      cancel('CANCELLED')
      return this
    }
  }
}

export class FetchOptions extends RpcOptions {
  forceFetch = false // force calling the current request (with new req params) and receive its response
  allowParallel = false // if false, only the first api fn is invoked when it is called multiple times

  constructor(data, options) {
    super()
    this.setData(data, options)
  }
}

/**
 * @callback RpcFn
 * @param {Object} req
 * @param {(resp) => {}} fn
 * @param {(e) => {}} errFn
 * @param {ReqOptions} options
 */

/**
 * @typedef {Object} ReqOptions
 * @property {'get' | 'post' | 'put' | 'delete'} method
 * @property {boolean} showLoading
 * @property {boolean} hash
 * @property {boolean} isNeedHeader
 */

/**
 * To return promise to get the api response
 * @param {RpcFn} fn // api/rpc function
 * @param {Object=} req
 * @param {Object=} options The options object in the rpc function
 * @returns {Cancellable<Any>}
 */

export const fetch = (fn, req = {}, options = {}) => {
  return new Cancellable((resolve, reject) => {
    fn(req,
      res => resolve(res?.body || res),
      e => reject(e),
      options
    )
  })
}

/**
 * @type {WeakMap<Function, Cancellable<Any>>}
 */
const __fetchList = new WeakMap()
// window.__fetchList = __fetchList

/**
 * @param {Function} fn The api function
 * @param {Any} [req] The Api request data
 * @param {FetchOptions} [options] The options object in the rpc function
 */
export const fetchOnce = (fn, req, options = {}) => {
  const { forceFetch, allowParallel, ...reqOptions } = options

  const __add = promise => {
    if (allowParallel) return
    __fetchList.set(fn, promise)
  }

  const __remove = () => {
    if (allowParallel) return
    __fetchList.delete(fn)
  }

  let promise = __fetchList.get(fn)
  if (promise && forceFetch && !allowParallel) {
    promise.cancel()
    __remove() // remove immediately after cancel
  }
  if (!promise || forceFetch || allowParallel) {
    log(`API Req -- ${fn.name}`, req?.constructor.name || '', req || '')
    promise = fetch(fn, req, reqOptions)
    const _cancelOrig = promise.cancel
    promise = promise
      .then(res => {
        log(`API Resp -- ${fn.name}`, res)
        __remove()
        return res
      })
      .catch(e => {
        logErr(`API Resp err -- ${fn.name}`, e, req)
        if (e === 'cancelled') {
          throw new Error(e, {details: `The previous ${fn.name}'s promise is cancelled...`})
        } else {
          __remove()
          throw e
        }
      })
    promise.cancel = _cancelOrig
    __add(promise)
  }
  return promise
}
