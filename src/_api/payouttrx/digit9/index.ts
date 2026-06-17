import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { payouttrxDigitRowType } from 'src/types/apps/payouttrxTypes'
import { getPay } from './types'

const getDigit9Codes = async () => {
  return await axios(ReqMethodsProps.get, endpoint.getCode, {})
}

const getPSPnamesDigit9 = async () => {
  return await axios(ReqMethodsProps.post, endpoint.pspDigit9, {})
}

const getDigit9Services = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get, params)
}

const checkingDigit9Status = async (previousData: any) => {
  return await axios(ReqMethodsProps.post, endpoint.check, previousData)
}

const checkingDigit9Credit = async () => {
  return await axios(ReqMethodsProps.get, endpoint.checkCredit, {})
}

const addDigit9Services = async (params: payouttrxDigitRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.add, params)
}

const importDigit9Services = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.import, params)
}

const editDigit9Services = async (params: payouttrxDigitRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.edit, params)
}

const delDigit9Services = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.del, { _id: params })
}

const exportDigit9Services = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}

const exportdownloadDigit9Template = async () => {
  return await axios(ReqMethodsProps.post, endpoint.exportdownloadtemplate)
}


export {
  getDigit9Codes,
  getPSPnamesDigit9,
  getDigit9Services,
  addDigit9Services,
  editDigit9Services,
  delDigit9Services,
  exportDigit9Services,
  importDigit9Services,
  exportdownloadDigit9Template,
  checkingDigit9Status,
  checkingDigit9Credit
}
