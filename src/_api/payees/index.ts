import axios from 'src/_axios'
import uploaderaxios from 'src/_axios/uploader'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoints'
import { payServiceRowType } from 'src/types/apps/payServiceTypes'
import { createPayeeParams, DeletePayeeParams, EnablePayeeParams, exportParams, getPayeesParams, updatePayeesParams } from 'src/types/apps/payeeType'

const getPayeesByPagenation = async (params: getPayeesParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_payees, params)
}

const getAllPayees = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_all_payees )
}

const createPayee = async (params: any) => {
  return await uploaderaxios.post(endpoint.create_payees, params)
}

const cretePayeeWithoutFile = async (params: any) => {
  return await uploaderaxios.post(endpoint.create_payees_without_file, params)
}

const editPayees = async (params: updatePayeesParams) => {
  return await axios(ReqMethodsProps.post, endpoint.edit, params)
}

const delPayees = async (params: DeletePayeeParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete, params)
}

const changePayeesStatus = async (params: EnablePayeeParams) => {
  return await axios(ReqMethodsProps.post, endpoint.changeStatus, params)
}

const exportPayees = async (params: exportParams) => {
  return await axios(ReqMethodsProps.post, endpoint.export, params)
}

const uploadPayeeFile = async (params: any) => {
  return await uploaderaxios.post(endpoint.upload_file, params)
}

export { getPayeesByPagenation, getAllPayees, createPayee, editPayees, delPayees, exportPayees, changePayeesStatus, uploadPayeeFile, cretePayeeWithoutFile }
