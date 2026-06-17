import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { payouttrxRowType } from 'src/types/apps/payouttrxTypes'
import { getPay } from './types'

const getServices = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get, params)
}
const getPSPnames = async (isAll: boolean) => {
  return await axios(ReqMethodsProps.post, endpoint.psp, { isAll })
}

const checkingStatus = async (merchantId: any, merchantRfNum: any, additionalData?: any) => {
  return await axios(ReqMethodsProps.post, endpoint.check, { merchantId, merchantRfNum, additionalData })
}

const checkBalance_a = async (sendingData: any) => {
  return await axios(ReqMethodsProps.post, endpoint.checkBalance, { data: sendingData })
}

const checkBalance_p5 = async (sendingData: any) => {
  return await axios(ReqMethodsProps.post, endpoint.checkBalance_p5, { data: sendingData })
}

const checkBalance_icep = async () => {
  return await axios(ReqMethodsProps.get, endpoint.checkBalance_icep, { })
}

const addServices = async (params: payouttrxRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.add, params)
}

const importServices = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.import, params)
}

const editServices = async (params: payouttrxRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.edit, params)
}

const delServices = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.del, { _id: params })
}

const exportServices = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}

const exportdownloadTemplate = async () => {
  return await axios(ReqMethodsProps.post, endpoint.exportdownloadtemplate)
}

const getMerchant = async () => {
  return await axios(ReqMethodsProps.post, endpoint.initMerchant, {})
}

export {
  getServices,
  addServices,
  editServices,
  delServices,
  exportServices,
  getMerchant,
  importServices,
  exportdownloadTemplate,
  getPSPnames,
  checkingStatus,
  checkBalance_a,
  checkBalance_p5,
  checkBalance_icep
}
