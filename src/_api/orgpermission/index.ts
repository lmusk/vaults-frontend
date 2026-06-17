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

const get_orgpermission = async (params: getPermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_permission, params)
}

const create_orgpermission = async (params: createPermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_permission, params)
}

const update_orgpermission = async (params: updatePermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_permission, params)
}

const delete_orgpermission = async (params: deletePermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_permission, params)
}

const orderupdate_orgpermission = async (params: orderupdatePermissionParams) => {
  return await axios(ReqMethodsProps.post, endpoint.orderupdate_permission, params)
}
const allget_orgpermission = async () => {
  return await axios(ReqMethodsProps.get, endpoint.allget, {})
}
export {
  create_orgpermission,
  get_orgpermission,
  update_orgpermission,
  delete_orgpermission,
  orderupdate_orgpermission,
  allget_orgpermission
}
