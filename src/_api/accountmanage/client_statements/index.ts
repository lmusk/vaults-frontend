import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createStatementParams, deleteStatementParams, getStatementParams, updateStatementParams } from './type'

export const get_statement_client = async (params: getStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement_client, params)
}

export const export_statement_client = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement_client, { type: param })
}

export const update_statement_client = async (params: updateStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_statement_client, params)
}

export const get_flaggedstatement_client = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_flaggedstatement_client)
}
