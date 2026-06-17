import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getLocationParams } from 'src/types/apps/datacenterType'
import { KycUpdateStatusProps, KycCompleteUpdateStatusProps } from 'src/types/apps/playerTypes'
import uploaderaxios from '../../../_axios/uploader'

export const get_orgusersKYC = async () => await axios(ReqMethodsProps.post, endpoint.get_usersKYC, {})

export const get_orckyclist = async (param: getLocationParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_kyclist, param)
}

export const update_orgkycstatus = async (param: KycUpdateStatusProps) => {
  return await axios(ReqMethodsProps.post, endpoint.update_kycstatus, param)
}

export const update_orgkyccompletestatus = async (param: KycCompleteUpdateStatusProps) => {
  return await axios(ReqMethodsProps.post, endpoint.update_kyc_complete_status, param)
}

export const validate_orgkyc = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.validate_kyc, { type: param })
}

export const uploadOrgDocument = (params: any) => {
  return uploaderaxios.post(endpoint.uploaddocument, params)
}

export const uploadOrgKYC = (params: any) => {
  return uploaderaxios.post(endpoint.uploadingData, params)
}

export const exportOrgDocument = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}
export const get_org_kyc_token = async (token_payload: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_kyc_token, {token_payload})
}

export const send_email_to_customer = async (email: string) => {
  return await axios(ReqMethodsProps.post, endpoint.send_email_to_customer, {email})
}
