import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import {
  createUserParams,
  deleteUserParams,
  getUsersParams,
  updateUserParams,
  resetUserPassParams,
  isCurrentPasswordParams,
  EnableUserParams,
  resetUserExpDatePassParams,
  CheckerStatusUserParams
} from 'src/types/apps/userTypes'
import uploaderaxios from 'src/_axios/uploader'
import endpoint from './endpoint'

const get_allusers = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_allusers, {})
}

// const get_org_users = async () => {
//   return await axios(ReqMethodsProps.get, endpoint.get_org_users, {})
// }
const get_users = async (params: getUsersParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_users, params)
}

const create_user = async (params: createUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_user, params)
}

const update_user = async (params: updateUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_user, params)
}

const delete_user = async (params: deleteUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_user, params)
}

const reset_userpassword = async (params: resetUserPassParams) => {
  return await axios(ReqMethodsProps.post, endpoint.reset_pass, params)
}

const reset_userexpdate = async (params: resetUserExpDatePassParams) => {
  return await axios(ReqMethodsProps.post, endpoint.reset_expdate, params)
}

const is_currentpassword = async (params: isCurrentPasswordParams) => {
  return await axios(ReqMethodsProps.post, endpoint.is_currentpassword, params)
}

const enable_twostep = async (params: EnableUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.enable_twostep, params)
}

const changeCheckerStatus = async (params: CheckerStatusUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.change_checkerstatus, params)
}

const clear_twostep = async (params: deleteUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.clear_twostep, params)
}

const update_profile = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.update_profile, params)
}

const delete_profile = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_profile, params)
}

const upload_avatar = async (params: any) => {
  return uploaderaxios.post(endpoint.upload_avatar, params)
}

const export_customer = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.export_customer, params)
}

export {
  get_allusers,
  get_users,
  create_user,
  update_user,
  delete_user,
  reset_userpassword,
  is_currentpassword,
  enable_twostep,
  clear_twostep,
  update_profile,
  upload_avatar,
  delete_profile,
  reset_userexpdate,
  changeCheckerStatus,
  export_customer,
  // get_org_users
}
