import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import {
  payouttrxRowType_RemitPro_Recipient,
  payouttrxRowType_RemitPro_Sender,
  payouttrxRowType_RemitPro
} from 'src/types/apps/payouttrxTypes'
import { getPay } from './types'

const getPSPnamesRemitPro = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_pspNames, {})
}

const getRemitPros = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get_transaction, params)
}

const getRemitPro_allsenders = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_allsender, {})
}

const getRemitPro_allrecipients = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_allrecipient, {})
}

const getRemitPro_senders = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get_sender, params)
}

const getRemitPro_recipients = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get_recipient, params)
}

const addRemitPro_senders = async (params: payouttrxRowType_RemitPro_Sender) => {
  return await axios(ReqMethodsProps.post, endpoint.add_sender, params)
}
const addRemitPro_recipients = async (params: payouttrxRowType_RemitPro_Recipient) => {
  return await axios(ReqMethodsProps.post, endpoint.add_recipient, params)
}

const editRemitPro_senders = async (params: payouttrxRowType_RemitPro_Sender) => {
  return await axios(ReqMethodsProps.post, endpoint.edit_sender, params)
}

const addRemitPro = async (params: payouttrxRowType_RemitPro) => {
  return await axios(ReqMethodsProps.post, endpoint.add_transaction, params)
}

const checking_RemitProStatus = async (previousData: any) => {
  return await axios(ReqMethodsProps.post, endpoint.check, previousData)
}

// -----------comes from api-----------------
const get_idTypes = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_idTypes, {})
}
const get_countries = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_countries, {})
}
const get_provinces = async (countryId: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_provinces, { countryId })
}
const get_cities = async (provinceId: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_cities, { provinceId })
}
const get_suburbs = async (cityId: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_suburbs, { cityId })
}
const get_areas = async (suburbId: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_areas, { suburbId })
}
const get_banks = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_banks, {})
}
const get_sourceOfFunds = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_sourceOfFunds, {})
}
const get_purposeOfFunds = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_purposeOfFunds, {})
}

export {
  getPSPnamesRemitPro,
  getRemitPro_senders,
  addRemitPro_senders,
  editRemitPro_senders,
  getRemitPro_recipients,
  addRemitPro_recipients,
  addRemitPro,
  getRemitPros,
  getRemitPro_allsenders,
  getRemitPro_allrecipients,
  checking_RemitProStatus,
  
  // comes from api
  get_idTypes,
  get_countries,
  get_provinces,
  get_cities,
  get_suburbs,
  get_areas,
  get_banks,
  get_sourceOfFunds,
  get_purposeOfFunds
}
