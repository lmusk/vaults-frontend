import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getVolumes } from 'src/types/apps/volumes'

export const get_volumes = async (param: getVolumes) => {
    return await axios(ReqMethodsProps.post, endpoint.get_volumes, param)
}

export const load_volumes = async () => {
    return await axios(ReqMethodsProps.post, endpoint.load_volumes)
}
