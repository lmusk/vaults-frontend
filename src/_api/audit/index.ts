import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getAuditParams } from './type'

export const get_audit = async (params: getAuditParams) => {
    return await axios(ReqMethodsProps.post, endpoint.get_audit, params)
}
