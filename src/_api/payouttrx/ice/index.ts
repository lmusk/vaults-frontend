import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { payouttrxRowType } from 'src/types/apps/payouttrxTypes'
import { getPay } from './types'

const getServices_ICE = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get, params)
}
const getPSPnames_ICE = async () => {
  return await axios(ReqMethodsProps.post, endpoint.psp, {})
}

const checkingStatus_ICE = async (pspName: any, merchantRfNum: any, callbackTxnId: any, additionalData?: any) => {
  return await axios(ReqMethodsProps.post, endpoint.check, { pspName, merchantRfNum, callbackTxnId, additionalData })
}

const checkBalance_a_ICE = async (sendingData: any) => {
  return await axios(ReqMethodsProps.post, endpoint.checkBalance, { data: sendingData })
}

const addServices_ICE = async (params: payouttrxRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.add, params)
}

const importServices_ICE = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.import, params)
}

const editServices_ICE = async (params: payouttrxRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.edit, params)
}

const delServices_ICE = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.del, { _id: params })
}

const exportServices_ICE = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}

const exportdownloadTemplate_ICE = async () => {
  return await axios(ReqMethodsProps.post, endpoint.exportdownloadtemplate)
}

const getMerchant_ICE = async () => {
  return await axios(ReqMethodsProps.post, endpoint.initMerchant, {})
}

export {
  getServices_ICE,
  addServices_ICE,
  editServices_ICE,
  delServices_ICE,
  exportServices_ICE,
  getMerchant_ICE,
  importServices_ICE,
  exportdownloadTemplate_ICE,
  getPSPnames_ICE,
  checkingStatus_ICE,
  checkBalance_a_ICE
}
