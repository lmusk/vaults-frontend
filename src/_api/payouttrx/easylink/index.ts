import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { payouttrx_easylink_rowType } from 'src/types/apps/payouttrxTypes'
import { getPay } from './types'
import uploaderaxios from 'src/_axios/uploader'

const getEasylinkCodes = async () => {
  return await axios(ReqMethodsProps.get, endpoint.getCode, {})
}

const getPSPnamesEasylink = async () => {
  return await axios(ReqMethodsProps.post, endpoint.pspEasylink, {})
}

const getEasylinkServices = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get, params)
}

const check_easylink_status = async (reference: string) => {
  return await axios(ReqMethodsProps.post, endpoint.check, {reference})
}

const checkingEasylinkCredit = async () => {
  return await axios(ReqMethodsProps.get, endpoint.checkCredit, {})
}

const addEasylinkServices = async (params: any) => {
  return uploaderaxios.post(endpoint.add, params)
}

const importEasylinkServices = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.import, params)
}

const exportEasylinkServices = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}

const exportdownloadEasylinkTemplate = async () => {
  return await axios(ReqMethodsProps.post, endpoint.exportdownloadtemplate)
}


// api for esaylink basic data 

const get_easylink_currency_country = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_currency_country)
}
const get_easylink_relations = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_relations)
}
const get_easylink_sources = async (destination_country: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_sources, {destination_country})
}
const get_easylink_purposes = async (destination_country: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_purposes, {destination_country})
}
const get_easylink_countries = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_countries)
}
const get_easylink_banks = async (destination_country: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_banks, {destination_country})
}


export {
  getEasylinkCodes,
  getPSPnamesEasylink,
  getEasylinkServices,
  addEasylinkServices,
  exportEasylinkServices,
  importEasylinkServices,
  exportdownloadEasylinkTemplate,
  check_easylink_status,
  checkingEasylinkCredit, 

  // api for easylink basic data
  get_easylink_currency_country,
  get_easylink_relations,
  get_easylink_sources,
  get_easylink_purposes,
  get_easylink_countries,
  get_easylink_banks,
}
