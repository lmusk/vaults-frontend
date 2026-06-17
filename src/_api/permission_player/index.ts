import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import {
  createPermissionPlayerParams,
  deletePermissionPlayerParams,
  getPermissionPlayerParams,
  updatePermissionPlayerParams
} from 'src/types/apps/permissionPlayerTypes'
import endpoint from './endpoint'

const get_permissionPlayer = async (params: getPermissionPlayerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_permission, params)
}

const create_permissionPlayer = async (params: createPermissionPlayerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_permission, params)
}

const update_permissionPlayer = async (params: updatePermissionPlayerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_permission, params)
}

const delete_permissionPlayer = async (params: deletePermissionPlayerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_permission, params)
}

const allget_permissionPlayer = async () => {
  return await axios(ReqMethodsProps.get, endpoint.allget, {})
}
export {
  create_permissionPlayer,
  get_permissionPlayer,
  update_permissionPlayer,
  delete_permissionPlayer,
  allget_permissionPlayer
}
