import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createMasterOfflineTransactionParams, deleteMasterOfflineTransactionParams, getMasterOfflineTransactionParams, updateMasterOfflineTransactionParams } from './type'

export const get_masterofflineTransaction = async (params: getMasterOfflineTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement, params)
}

export const create_masterofflineTransaction = async (params: createMasterOfflineTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_statement, params)
}

export const update_masterofflineTransaction = async (params: updateMasterOfflineTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_statement, params)
}

export const delete_masterofflineTransaction = async (params: deleteMasterOfflineTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_statement, params)
}

export const export_masterofflineTransaction = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement, { type: param })
}