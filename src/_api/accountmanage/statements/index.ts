import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createStatementParams, deleteStatementParams, getStatementParams, processStatementParams, updateStatementParams } from './type'

export const get_statement = async (params: getStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement, params)
}

export const create_statement = async (params: createStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_statement, params)
}

export const update_statement = async (params: updateStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_statement, params)
}

export const delete_statement = async (params: deleteStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_statement, params)
}

export const export_statement = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement, { type: param })
}

export const import_statement = async (param: any) => {
  return await axios(ReqMethodsProps.post, endpoint.import_statement, param)
}