import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { changeDoc, getDoc } from './types'
import uploaderaxios from "../../_axios/uploader"

const get_doc = async (params: getDoc) => {
  return await axios(ReqMethodsProps.post, endpoint.get_doc, params)
}

const change_doc_status = async (params: changeDoc) => {
  return await axios(ReqMethodsProps.post, endpoint.change_doc_status, params)
}

const check_doc_status = async () => {
  return await axios(ReqMethodsProps.post, endpoint.check_doc_status)
}

const create_doc = async (params: any) => {
  return await uploaderaxios.post(endpoint.upload_doc, params)
}

const export_mss = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.mss_export, { type: params })
}

export { get_doc, change_doc_status, check_doc_status, create_doc, export_mss }
