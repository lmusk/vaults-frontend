import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import {
  createPermissionParams,
  deletePermissionParams,
  getPermissionParams,
  orderupdatePermissionParams,
  updatePermissionParams
} from 'src/types/apps/permissionTypes'
import endpoint from './endpoint'

const get_permission = async (params: getPermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_permission, params)
}

const create_permission = async (params: createPermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_permission, params)
}

const update_permission = async (params: updatePermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_permission, params)
}

const delete_permission = async (params: deletePermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_permission, params)
}

const orderupdate_permission = async (params: orderupdatePermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.orderupdate_permission, params)
}
const allget_permission = async () => {
  return await axios(ReqMethodsProps.get, endpoint.allget, {})
}
export {
  create_permission,
  get_permission,
  update_permission,
  delete_permission,
  orderupdate_permission,
  allget_permission
}
