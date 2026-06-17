import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createVAccountParams, deleteVAccountParams, getVAccountParams, updateVAccountParams } from './type'

export const getAllVaccount = async (param: { groupType: string }) => {
  return await axios(ReqMethodsProps.post, endpoint.get_allvaccounts, param)
}

export const getAllVaccountdashboard = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_all_dashboard_vaccounts)
}

export const getHomeData = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_home_data)
}

export const getTransactions = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.get_transaction, params)
}

export const get_vaccount = async (params: getVAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_vaccount, params)
}

export const create_vaccount = async (params: createVAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_vaccount, params)
}

export const update_vaccount = async (params: updateVAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_vaccount, params)
}

export const delete_vaccount = async (params: deleteVAccountParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_vaccount, params)
}

export const export_vaccount = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export_vaccount, { type: params })
}
