import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createTypeofTrxParams, deleteTypeofTrxParams, editTypeofTrxParams, getTypeofTrxParams, orderchangeTypeofTrxParams } from './type'

export const get_typeoftrx = async (param: getTypeofTrxParams) => {
    return await axios(ReqMethodsProps.post, endpoint.get_typeoftrx, param)
}

export const create_typeoftrx = async (params: createTypeofTrxParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create_typeoftrx, params)
}

export const changeorder_typeoftrx = async (params: orderchangeTypeofTrxParams) => {
    return await axios(ReqMethodsProps.post, endpoint.orderchange_typeoftrx, params)
}

export const delete_typeoftrx = async (params: deleteTypeofTrxParams) => {
    return await axios(ReqMethodsProps.post, endpoint.delete_typeoftrx, params)
}

export const edit_typeoftrx = async (params: editTypeofTrxParams) => {
    return await axios(ReqMethodsProps.post, endpoint.edit_typeoftrx, params)
}

export const get_alltypeoftrx = async () => {
    return await axios(ReqMethodsProps.get, endpoint.get_alltypeoftrx, {})
  }