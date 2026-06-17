import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createBankproviderParams, deleteBankproviderParams, getBankproviderParams, updateBankproviderParams } from './type'

export const get_bankprovider = async (params: getBankproviderParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_vabankprovider, params)
}

export const create_bankprovider = async (params: createBankproviderParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_vabankprovider, params)
}

export const update_bankprovider = async (params: updateBankproviderParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_vabankprovider, params)
}

export const delete_bankprovider = async (params: deleteBankproviderParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_vabankprovider, params)
}

export const export_bankprovider = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_vabankprovider, { type: param })
}

export const get_vabankProvider_list = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_vabankProvider_list)
}