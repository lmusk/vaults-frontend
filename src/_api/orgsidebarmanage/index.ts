import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import {
  createSidebarParams,
  deleteSidebarParams,
  orderupdateSidebarParams,
  updateSidebarParams
} from 'src/types/apps/sidebarType'
import endpoint from './endpoint'

const orgget_sidebars = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_sidebars, {})
}

const orgget_sidebars_byuser = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_sidebars_byuser, {})
}
const orgcreate_sidebars = async (params: createSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_sidebars, params)
}

const orgupdate_sidebars = async (params: updateSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_sidebars, params)
}

const orgdelete_sidebars = async (params: deleteSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_sidebars, params)
}

const orgorderupdate_sidebars = async (params: orderupdateSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.orderupdate_sidebars, params)
}

export { orgget_sidebars, orgcreate_sidebars, orgupdate_sidebars, orgdelete_sidebars, orgorderupdate_sidebars, orgget_sidebars_byuser }
