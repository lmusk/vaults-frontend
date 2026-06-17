import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { payServiceRowType } from 'src/types/apps/payServiceTypes'
import { getPay } from './types'

const getServices = async (params: getPay) => {
  return await axios(ReqMethodsProps.post, endpoint.get, params)
}

const getAllServices = async () => {
  return await axios(ReqMethodsProps.get, endpoint.getAll, {})
}

const addServices = async (params: payServiceRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.add, params)
}

const editServices = async (params: payServiceRowType) => {
  return await axios(ReqMethodsProps.post, endpoint.edit, params)
}

const delServices = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.del, { _id: params })
}

const changeServiceStatus = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.changeStatus, { _id: params })
}

const exportServices = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.export, { type: params })
}

export { getServices, getAllServices, addServices, editServices, delServices, exportServices, changeServiceStatus }
