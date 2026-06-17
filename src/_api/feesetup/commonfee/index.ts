import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createCommonFeeParams,createLocalFeeParams,updateCommonFeeParams, updateLocalFeeParams } from 'src/types/apps/feesetupType'

export const get_commonfee = async () => {
    return await axios(ReqMethodsProps.get, endpoint.get, {})
}

export const delete_commonfee = async (param: {id: string}) => {
    return await axios(ReqMethodsProps.post, endpoint.delete, param)
}

export const create_commonfee = async (param: createCommonFeeParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create, param)
}
export const update_commonfee = async (param: updateCommonFeeParams) => {
    return await axios(ReqMethodsProps.post, endpoint.update, param)
}

// local fee endpoints
export const get_localfee = async () => {
    return await axios(ReqMethodsProps.get, endpoint.get_localfee, {})
}

export const delete_localfee = async (param: {id: string}) => {
    return await axios(ReqMethodsProps.post, endpoint.delete_localfee, param)
}

export const create_localfee = async (param: createLocalFeeParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create_localfee, param)
}
export const update_localfee = async (param: updateLocalFeeParams) => {
    return await axios(ReqMethodsProps.post, endpoint.update_localfee, param)
}
