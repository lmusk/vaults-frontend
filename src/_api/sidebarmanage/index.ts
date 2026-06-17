import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import {
  createSidebarParams,
  deleteSidebarParams,
  orderupdateSidebarParams,
  updateSidebarParams
} from 'src/types/apps/sidebarType'
import endpoint from './endpoint'

const get_sidebars = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_sidebars, {})
}

const get_sidebars_byuser = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_sidebars_byuser, {})
}
const create_sidebars = async (params: createSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_sidebars, params)
}

const update_sidebars = async (params: updateSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_sidebars, params)
}

const delete_sidebars = async (params: deleteSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_sidebars, params)
}

const orderupdate_sidebars = async (params: orderupdateSidebarParams) => {
  return await axios(ReqMethodsProps.post, endpoint.orderupdate_sidebars, params)
}

export { get_sidebars, create_sidebars, update_sidebars, delete_sidebars, orderupdate_sidebars, get_sidebars_byuser }
