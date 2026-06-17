import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createFeepricingParams, updateFeepricingParams, FeesetupPricingType } from 'src/types/apps/feesetupType'

const get_feepricing_by_country = async (countryId: string) => {
  return await axios(ReqMethodsProps.post, endpoint.get_by_country, { countryId: countryId })
}

const create_feepricing = async (params: createFeepricingParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create, params)
}

const update_feepricing = async (params: updateFeepricingParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update, params)
}

const delete_feepricing = async (params: {countryId: string, _id: string}) => {
  return await axios(ReqMethodsProps.post, endpoint.delete, params)
}

export { 
    get_feepricing_by_country,
    create_feepricing,
    update_feepricing,
    delete_feepricing
}
