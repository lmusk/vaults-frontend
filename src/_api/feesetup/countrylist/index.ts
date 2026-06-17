import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getLocationParams } from 'src/types/apps/datacenterType'
import { createIbanGroupParams, deleteIbanGroupParams } from 'src/types/apps/userTypes'

export const get_allfeecountries = async () => {
    return await axios(ReqMethodsProps.get, endpoint.get_all, {})
}

export const get_feecountrylist = async (param: getLocationParams) => {
    return await axios(ReqMethodsProps.post, endpoint.get_list, param)
}

export const delete_feecountry = async (param: deleteIbanGroupParams) => {
    return await axios(ReqMethodsProps.post, endpoint.delete, param)
}

export const create_feecountry = async (param: createIbanGroupParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create, param)
}
