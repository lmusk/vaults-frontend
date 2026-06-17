import axios from 'src/_axios'
import uploaderaxios from 'src/_axios/uploader'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createStatementParams, createStatementParamsWithStablecoin, deleteStatementParams, getStatementParams, processStatementParams, updateStatementParams } from './type'

export const import_masterstatement = async (param: any) => {
  return await axios(ReqMethodsProps.post, endpoint.import_materstatement, param)
}

export const get_masterstatement = async (params: getStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_materstatement, params)
}

export const change_flagged_mark = async (params: getStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.change_flagged_mark, params)
}

export const get_masterstatement_dashboard = async (params: getStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_materstatement_dashboard, params)
}

export const export_masterstatement = async (param: string, timezone: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_masterstatement, { type: param, timezone })
}

export const export_masterstatement_with_query = async (param: string, query: {}) => {
  return await axios(ReqMethodsProps.post, endpoint.export_masterstatement_with_query, { type: param, query: query })
}

export const update_masterstatement = async (params: updateStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_masterstatement, params)
}

export const delete_masterstatement = async (params: deleteStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_masterstatement, params)
}

export const process_masterstatement = async (params: processStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.process_masterstatement, params)
}

export const create_masterstatement = async (params: createStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_masterstatement, params)
}

export const create_masterstatement_with_payment = async (params: any) => {
  return await uploaderaxios.post(endpoint.create_masterstatement_with_payment, params)
}

export const create_masterstatement_with_owntocustomer = async (params: any) => {
  return await uploaderaxios.post(endpoint.create_masterstatement_with_owntocustomer, params)
}

export const create_masterstatement_with_stablecoin = async (params: createStatementParamsWithStablecoin) => {
  return await axios(ReqMethodsProps.post, endpoint.create_masterstatement_with_stablecoin, params)
}
export const create_masterstatement_with_vatova = async (forFromAccount: createStatementParamsWithStablecoin, forToAccount: createStatementParamsWithStablecoin) => {
  return await axios(ReqMethodsProps.post, endpoint.create_masterstatement_with_vatova, { forFromAccount, forToAccount })
}

export const getWalletbalance_byvaaccountid = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.getWalletbalance_byvaaccountid, params)
}

export const updateMasterstatementInvoiceFile = async (params: any) => {
  return await uploaderaxios.post(endpoint.update_masterstatement_invoicefile, params)
}