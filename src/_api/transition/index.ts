import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getBpayInfoParams } from './type'

export const get_transition = async (params: getBpayInfoParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_BpayInfo, params)
}