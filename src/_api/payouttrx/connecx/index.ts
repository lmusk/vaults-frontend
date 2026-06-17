import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import {
  payouttrxConnecxRowType
} from 'src/types/apps/payouttrxTypes'
import { getPay } from './types'

const getPSPnamesConnecx = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_pspNames, {})
}

const getConnecx = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get_transaction, params)
}

const addConnecxPayout = async (params: payouttrxConnecxRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.add_transaction, params)
}

const checking_ConnecxStatus = async (previousData: any) => {
  return await axios(ReqMethodsProps.post, endpoint.check_status, previousData)
}

const check_connecxCredit = async () => {
  return await axios(ReqMethodsProps.get, endpoint.check_credit, {})
}

// -----------comes from api-----------------
const get_bankCodes = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_banckCodes, {})
}
const get_channelSpecs = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_channelSpecs, {})
}

export {
  getPSPnamesConnecx,
  getConnecx,
  addConnecxPayout,
  checking_ConnecxStatus,
  check_connecxCredit,
  
  // comes from api
  get_bankCodes,
  get_channelSpecs
}
