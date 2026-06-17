import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import uploaderaxios from 'src/_axios/uploader'

export const setuiroleconfig = async (params: { type: string; value: string }) => {
  return await axios(ReqMethodsProps.post, endpoint.set_ui_role_config, params)
}

export const getuiroleconfig = async (params: string[]) => {
  return await axios(ReqMethodsProps.post, endpoint.get_ui_role_config, params)
}

export const getAvailableDownload = async (type: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_available_download, { type })
}

export const exportRoleInfo = async (type: string, data: any) => {
  return await axios(ReqMethodsProps.post, endpoint.export_UI_role, { type, data })
}
export const get_cmsconfig_type = async (type: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_cmsconfig_type, { type })
}

export const upload_logo = async (params: any) => {
  return uploaderaxios.post(endpoint.upload_logo, params)
}

