import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getBalanceHistoryParams } from './type'

export const get_balancehistory = async (params: getBalanceHistoryParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement, params)
}

export const update_accountbalance_history = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.update_accountbalance, params)
}

export const export_balancehistory = async (param: string, timezone: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement, { type: param, timezone })
}