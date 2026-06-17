import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'

export const orgsetuiroleconfig = async (params: { type: string; value: string }) => {
  return await axios(ReqMethodsProps.post, endpoint.set_ui_role_config, params)
}

export const orggetuiroleconfig = async (params: string[]) => {
  return await axios(ReqMethodsProps.post, endpoint.get_ui_role_config, params)
}

export const orggetAvailableDownload = async (type: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_available_download, { type })
}

export const orgexportRoleInfo = async (type: string, data: any) => {
  return await axios(ReqMethodsProps.post, endpoint.export_UI_role, { type, data })
}
export const orgget_cmsconfig_type = async (type: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_cmsconfig_type, { type })
}
