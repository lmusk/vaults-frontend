import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getClientLedgerStatementParams } from './type'

export const get_statement_clientLedger = async (params: getClientLedgerStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement_client, params)
}

export const get_statement_clientLedger_commission = async (params: getClientLedgerStatementParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement_client_commission, params)
}

export const export_statement_clientLedger = async (param: string, query: any, timezone?: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement_client, { type: param, query, timezone })
}

export const export_statement_clientLedger_commission = async (va_id: string, dateFrom: any, dateTo: any, timezone: string, type: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement_client_commission, { va_id, dateFrom, dateTo, timezone, type })
}
