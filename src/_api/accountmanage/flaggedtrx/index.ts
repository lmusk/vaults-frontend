import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createflaggedTransactionParams, deleteflaggedTransactionParams, getflaggedTransactionParams, updateflaggedTransactionParams } from './type'

export const get_flaggedTransaction = async (params: getflaggedTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement, params)
}

export const create_flaggedTransaction = async (params: createflaggedTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_statement, params)
}

export const update_flaggedTransaction = async (params: updateflaggedTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_statement, params)
}

export const delete_flaggedTransaction = async (params: deleteflaggedTransactionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_statement, params)
}

export const export_flaggedTransaction = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement, { type: param })
}