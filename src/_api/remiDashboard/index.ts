import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { dateQuery } from './types'

const getData = async (params?: dateQuery) => {
  return await axios(ReqMethodsProps.post, endpoint.get, params)
}

export { getData }
