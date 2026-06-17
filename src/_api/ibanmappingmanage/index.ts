import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getLocationParams } from 'src/types/apps/datacenterType'
import { createIbanMappingParams, deleteIbanGroupParams } from 'src/types/apps/userTypes'

export const get_ibanmappinglist = async (param: getLocationParams) => {
    return await axios(ReqMethodsProps.post, endpoint.get_list, param)
}

export const delete_ibanmapping = async (param: deleteIbanGroupParams) => {
    return await axios(ReqMethodsProps.post, endpoint.delete, param)
}

export const create_ibanmapping = async (param: createIbanMappingParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create, param)
}
