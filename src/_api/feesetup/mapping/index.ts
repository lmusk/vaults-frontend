import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getLocationParams } from 'src/types/apps/datacenterType'
import { createFeemappingParams, updateFeemappingParams, deleteFeemappingParams, getFeemappingParams } from 'src/types/apps/feesetupType'

export const get_feemapping = async (param: getFeemappingParams) => {
    return await axios(ReqMethodsProps.post, endpoint.get_list, param)
}

export const create_feemapping = async (param: createFeemappingParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create, param)
}

export const update_feemapping = async (param: updateFeemappingParams) => {
    return await axios(ReqMethodsProps.post, endpoint.update, param)
}

export const delete_feemapping = async (param: deleteFeemappingParams) => {
    return await axios(ReqMethodsProps.post, endpoint.delete, param)
}
