import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getBpayInfoParams } from './type'
import { updateBpayInfoParams } from 'src/types/apps/BpayInfoTypes'

export const get_BpayInfo = async (params: getBpayInfoParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_BpayInfo, params)
}

export const create_BpayInfo = async (params: updateBpayInfoParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_BpayInfo, params)
}

export const export_BpayInfo = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_BpayInfo, {type: params})
}