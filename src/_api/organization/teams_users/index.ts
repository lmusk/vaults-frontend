import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getLocationParams } from 'src/types/apps/datacenterType'
import { createOrgUserParams, editOrgUserParams, deleteOrgUserParams } from './types'

export const get_orguserlist = async (param: getLocationParams) => {
    return await axios(ReqMethodsProps.post, endpoint.get_list, param)
}

export const delete_orguser = async (param: deleteOrgUserParams) => {
    return await axios(ReqMethodsProps.post, endpoint.delete, param)
}

export const create_orguser = async (param: createOrgUserParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create, param)
}

export const edit_orguser = async (param: editOrgUserParams) => {
    return await axios(ReqMethodsProps.post, endpoint.edit, param)
}
