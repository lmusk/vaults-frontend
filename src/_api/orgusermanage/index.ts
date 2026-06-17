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

const orgget_allusers = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_allusers, {})
}

const get_org_users = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_org_adminusers, {})
}
const get_org_cusers = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_org_users, {})
}
const get_org_customers = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_org_customers, {})
}

const get_org_members = async (adminId: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_org_members, {adminId})
}
const orgget_users = async (params: getUsersParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_users, params)
}

const orgcreate_user = async (params: createUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_user, params)
}

const orgupdate_user = async (params: updateUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_user, params)
}

const orgdelete_user = async (params: deleteUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_user, params)
}

const orgreset_userpassword = async (params: resetUserPassParams) => {
  return await axios(ReqMethodsProps.post, endpoint.reset_pass, params)
}

const orgreset_userexpdate = async (params: resetUserExpDatePassParams) => {
  return await axios(ReqMethodsProps.post, endpoint.reset_expdate, params)
}

const orgis_currentpassword = async (params: isCurrentPasswordParams) => {
  return await axios(ReqMethodsProps.post, endpoint.is_currentpassword, params)
}

const orgenable_twostep = async (params: EnableUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.enable_twostep, params)
}

const orgchangeCheckerStatus = async (params: CheckerStatusUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.change_checkerstatus, params)
}

const orgclear_twostep = async (params: deleteUserParams) => {
  return await axios(ReqMethodsProps.post, endpoint.clear_twostep, params)
}

const orgupdate_profile = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.update_profile, params)
}

const orgdelete_profile = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_profile, params)
}

const orgupload_avatar = async (params: any) => {
  return uploaderaxios.post(endpoint.upload_avatar, params)
}

const orgexport_customer = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.export_customer, params)
}

export {
  orgget_allusers,
  orgget_users,
  orgcreate_user,
  orgupdate_user,
  orgdelete_user,
  orgreset_userpassword,
  orgis_currentpassword,
  orgenable_twostep,
  orgclear_twostep,
  orgupdate_profile,
  orgupload_avatar,
  orgdelete_profile,
  orgreset_userexpdate,
  orgchangeCheckerStatus,
  orgexport_customer,
  get_org_users,
  get_org_customers,
  get_org_cusers,
  get_org_members
}
