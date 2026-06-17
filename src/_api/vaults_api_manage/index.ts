import vaultaxios from 'src/_axios/vaultsAxios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'

export const get_vaults_api_data = async () => {
    return await vaultaxios(ReqMethodsProps.get, endpoint.get_keys, {})
}

export const create_vaults_api_data = async (type: string) => {
    return await vaultaxios(ReqMethodsProps.post, endpoint.create_key, {type})
}
