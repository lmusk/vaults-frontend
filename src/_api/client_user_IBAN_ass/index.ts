import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getBpayInfoParams } from './type'
import { deleteIBAN_vir_assType, updateIBAN_vir_assType } from 'src/types/apps/IBAN_assType'

export const get_IBAN_ass = async (params: getBpayInfoParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_IBAN_ass, params)
}

export const create_IBAN_ass = async (params: updateIBAN_vir_assType) => {
  return await axios(ReqMethodsProps.post, endpoint.create_IBAN_ass, params)
}

export const update_IBAN_ass = async (params: updateIBAN_vir_assType) => {
  return await axios(ReqMethodsProps.post, endpoint.update_IBAN_ass, params)
}

export const delete_IBAN_ass = async (params: deleteIBAN_vir_assType) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_IBAN_ass, params)
}

export const export_IBAN_ass = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_IBAN_ass, { type: params })
}

export const get_IBAN_ass_list = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_IBAN_ass_list,)
}
