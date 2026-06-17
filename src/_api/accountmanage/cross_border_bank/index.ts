import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { get_crossBorderAccountParams, create_crossBorderAccountParams, update_crossBorderAccountParams, delete_crossBorderAccountParams } from './type'

export const get_cross_border_bank = async (params: get_crossBorderAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_cross_border_bank, params)
}

export const create_cross_border_bank = async (params: create_crossBorderAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_cross_border_bank, params)
}

export const update_cross_border_bank = async (params: update_crossBorderAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_cross_border_bank, params)
}

export const delete_cross_border_bank = async (params: delete_crossBorderAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_cross_border_bank, params)
}

export const export_cross_border_bank = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_cross_border_bank, { type: params })
}

export const get_cross_border_bank_list = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_cross_border_bank_list)
}
