import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getRemi } from './types'
import { RemiRowType } from 'src/types/apps/remittanceTypes'

const getRemittance = async (params: getRemi) => {
  return await axios(ReqMethodsProps.post, endpoint.remi_get, params)
}

const addRemittance = async (params: { data: RemiRowType }) => {
  return await axios(ReqMethodsProps.post, endpoint.remi_add, params)
}

const export_remittance = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.remi_export, { type: params })
}

export { getRemittance, addRemittance, export_remittance }
