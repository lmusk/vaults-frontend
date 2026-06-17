import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createStatementPOBOParams, deleteStatementPOBOParams, getStatementPOBOParams, updateStatementPOBOParams } from './type'
import uploaderaxios from 'src/_axios/uploader'

export const get_statementpobo = async (params: getStatementPOBOParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement, params)
}

export const create_statementpobo = async (params: createStatementPOBOParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_statement, params)
}

export const update_statementpobo = async (params: updateStatementPOBOParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_statement, params)
}

export const delete_statementpobo = async (params: deleteStatementPOBOParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_statement, params)
}

export const export_statementpobo = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement, { type: param })
}

export const upload_statementpobo = async (param: string) => {
  return uploaderaxios.post(endpoint.upload_statement, param)
}