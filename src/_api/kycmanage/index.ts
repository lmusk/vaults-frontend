import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getLocationParams } from 'src/types/apps/datacenterType'
import { KycUpdateStatusProps } from 'src/types/apps/playerTypes'
import uploaderaxios from '../../_axios/uploader'

export const get_usersKYC = async () => await axios(ReqMethodsProps.post, endpoint.get_usersKYC, {})

export const get_kyclist = async (param: getLocationParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_kyclist, param)
}

export const update_kycstatus = async (param: KycUpdateStatusProps) => {
  return await axios(ReqMethodsProps.post, endpoint.update_kycstatus, param)
}

export const validate_kyc = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.validate_kyc, { type: param })
}

export const uploadDocument = (params: any) => {
  return uploaderaxios.post(endpoint.uploaddocument, params)
}

export const uploadKYC = (params: any) => {
  return uploaderaxios.post(endpoint.uploadingData, params)
}

export const exportDocument = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}
export const get_kyc_token = async (token_payload?: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_kyc_token, {token_payload})
}
