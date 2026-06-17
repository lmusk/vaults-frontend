import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getBlacklist, getWhitelist, updateBlacklist, updateWhitelist } from './types'

const get_whitelist = async (params: getWhitelist) => {
  return await axios(ReqMethodsProps.post, endpoint.get_whitelist, params)
}

const edit_whitelist = async (params: updateWhitelist) => {
  return await axios(ReqMethodsProps.post, endpoint.edit_whitelist, params)
}

const export_whitelist = async (type: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_whitelist, { type })
}

const get_blacklist = async (params: getBlacklist) => {
  return await axios(ReqMethodsProps.post, endpoint.get_blacklist, params)
}

const edit_blacklist = async (params: updateBlacklist) => {
  return await axios(ReqMethodsProps.post, endpoint.edit_blacklist, params)
}


const get2FACode = async (id: string, username: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_2fa, { id, username });

}

const EnableOtpCode = async (id: string, otpCode: string) => {
  return await axios(ReqMethodsProps.post, endpoint.enable_otp_code, { id, otpCode });
}

const OTPVerify = async (id: string, otpCode: string) => {
  return await axios(ReqMethodsProps.post, endpoint.verify_otp_code, { id, otpCode });
}
export {
  get_whitelist, edit_whitelist, export_whitelist, get_blacklist, edit_blacklist, get2FACode,
  EnableOtpCode,
  OTPVerify,
}
