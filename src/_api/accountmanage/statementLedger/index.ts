import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getStatementLedgerParams } from './type'


export const get_statement_ledger = async (params: getStatementLedgerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_statement_ledger, params)
}

export const export_statement_ledger = async (param: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_statement_ledger, { type: param })
}

export const total_statement_ledger = async () => {
  return await axios(ReqMethodsProps.post, endpoint.total_statement_ledger)
}
