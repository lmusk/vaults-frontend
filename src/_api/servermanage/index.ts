import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import {
  getServersParams
} from 'src/types/apps/serverTypes'
import endpoint from './endpoint'
const get_servers = async (params: getServersParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_servers, params)
}
const get_new_servers = async (params: getServersParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_new_servers, params)
}

const power_off = async (params: { projectID: string, serverID: number }) => {
  return await axios(ReqMethodsProps.post, endpoint.power_off, params)
}
const power_on = async (params: { projectID: string, serverID: number }) => {
  return await axios(ReqMethodsProps.post, endpoint.power_on, params)
}
const re_install = async (params: { projectID: string, serverID: number }) => {
  return await axios(ReqMethodsProps.post, endpoint.re_install, params)
}
const re_boot = async (params: { projectID: string, serverID: number }) => {
  return await axios(ReqMethodsProps.post, endpoint.re_boot, params)
}
const delete_server = async (params: { projectID: string, serverID: number, userID: string }) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_server, params)
}

const send_mail = async (params: {
  emailTo: string,
  subject: string,
  message: string,
  serverID: number
}) => {
  return await axios(ReqMethodsProps.post, endpoint.send_mail, params)
}


export { get_servers, delete_server, power_off, power_on, re_install, re_boot, get_new_servers, send_mail }
