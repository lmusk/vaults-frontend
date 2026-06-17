import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getPay } from './types'

const getAPIlog = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get, params)
}

const exportAPIlog = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}

export { getAPIlog, exportAPIlog }
