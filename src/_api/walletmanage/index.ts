import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getLocationParams } from 'src/types/apps/datacenterType'
import { KycUpdateStatusProps } from 'src/types/apps/playerTypes'
import { loadAllcheckoutParams, refreshParams, searchCheckoutParams } from 'src/types/apps/checkoutTypes'

export const getAllWallet = async () => {
  return await axios(ReqMethodsProps.post, endpoint.getAll, {})
}
export const getWalletStatus = async (param: KycUpdateStatusProps) => {
  return await axios(ReqMethodsProps.post, endpoint.getStatus, param)
}
export const getAllCheckout = async (params: loadAllcheckoutParams) => {
  return await axios(ReqMethodsProps.post, endpoint.getAllCheckout, params)
}

export const getAllCheckoutByPagination = async (param: getLocationParams) => {
  return await axios(ReqMethodsProps.post, endpoint.getAllCheckoutByPagination, param)
}

export const getCheckoutsBySearch = async (param: searchCheckoutParams) => {
  return await axios(ReqMethodsProps.post, endpoint.getCheckoutBySearch, param)
}

export const refreshTransaction = async (param: refreshParams) => {
  return await axios(ReqMethodsProps.post, endpoint.refreshTransaction, param)
}