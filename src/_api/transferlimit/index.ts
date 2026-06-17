import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createTransferLimitParams, editTransferLimitParams } from './type'

export const get_transferLimit = async () => {
    return await axios(ReqMethodsProps.get, endpoint.get_transferlimit, {})
}

export const create_transferLimit = async (params: createTransferLimitParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create_transferlimit, params)
}

export const edit_transferLimit = async (params: editTransferLimitParams) => {
    return await axios(ReqMethodsProps.post, endpoint.edit_transferlimit, params)
}

export const delete_transferLimit = async (_id: string) => {
    return await axios(ReqMethodsProps.post, endpoint.delete_transferlimit, {_id})
}