import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createOrgBillingParams, deleteOrgBillingParams, getOrgBillingParams, updateOrgBillingParams } from './type'

export const get_org_billing = async (params: getOrgBillingParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_org_billing, params)
}

export const create_org_billing = async (params: createOrgBillingParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_org_billing, params)
}

export const update_org_billing = async (params: updateOrgBillingParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_org_billing, params)
}

export const delete_org_billing = async (params: deleteOrgBillingParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_org_billing, params)
}


export const export_org_billing = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_org_billing, { type: param })
}

export const get_allOrgbilling = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_all_org_billing)
}

export const getMinAccountBalance = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_minaccountbalance_from_billing, {va_accountid: param})
}