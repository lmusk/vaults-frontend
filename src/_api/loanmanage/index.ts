import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import { GetLoansParams, Loan } from 'src/types/apps/loanTypes'
import endpoint from './endpoint'

export const getLoans = async (params: GetLoansParams) => {
  return await axios(ReqMethodsProps.post, endpoint.getLoans, params)
}

export const updateLoan = async (id: string, params: Partial<Loan>) => {
  return await axios(ReqMethodsProps.put, `${endpoint.loan}${id}`, params)
}

export const deleteLoan = async (id: string) => {
  return await axios(ReqMethodsProps.delete, `${endpoint.loan}${id}`)
}
