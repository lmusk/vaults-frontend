import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createVAccountParams_va, deleteVAccountParams_va, getAccountNumberParams, getVAccountParams_va, getVAccountParams_va_report, updatebalanceVAccountParams_va, updateVAccountParams_va, validateAccountNumberParams } from './type'

export const get_vaults_va = async (params: getVAccountParams_va) => {
  return await axios(ReqMethodsProps.post, endpoint.get_vaults_va, params)
}

export const get_vaults_va_report = async (params: getVAccountParams_va_report) => {
  return await axios(ReqMethodsProps.post, endpoint.get_vaults_va_report, params)
}

export const create_vaults_va = async (params: createVAccountParams_va) => {
  return await axios(ReqMethodsProps.post, endpoint.create_vaults_va, params)
}

export const update_vaults_va = async (params: updateVAccountParams_va) => {
  return await axios(ReqMethodsProps.post, endpoint.update_vaults_va, params)
}

export const delete_vaults_va = async (params: deleteVAccountParams_va) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_vaults_va, params)
}

export const export_vaults_va = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_vaults_va, { type: params })
}

export const export_vaults_va_report = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_vaults_va_report, { type: params })
}

export const get_all_dashboard_vaccounts_va = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_all_dashboard_vaccounts_va)
}

export const updateBalance_vaults_va = async (params: updatebalanceVAccountParams_va) => {
  return await axios(ReqMethodsProps.post, endpoint.updateBalance_vaults_va, params)
}

export const get_vaults_va_all = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_vaults_va_all)
}

export const get_mastervaults_va_all = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_mastervaults_va_all)
}

export const get_accountNumber = async (params: getAccountNumberParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_accountNumber, params)
}

export const validate_accountNumber = async (params: validateAccountNumberParams) => {
  return await axios(ReqMethodsProps.post, endpoint.validate_accountNumber, params)
}
