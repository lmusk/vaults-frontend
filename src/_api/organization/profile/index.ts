import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { ProfilePriceRowType } from './type'

export const get_profileprice = async (param: {
  pagination: {
    page: number
    pageSize: number
  }
}) => {
  return await axios(ReqMethodsProps.post, endpoint.get_price, param)
}

export const create_profileprice = async (param: {
  params: ProfilePriceRowType
  pagination: {
    page: number
    pageSize: number
  }
}) => {
  return await axios(ReqMethodsProps.post, endpoint.create_price, param)
}

export const update_profileprice = async (param: {
  params: ProfilePriceRowType
  pagination: {
    page: number
    pageSize: number
  }
}) => {
  return await axios(ReqMethodsProps.post, endpoint.update_price, param)
}

export const delete_profileprice = async (param: {
  params: { id?: string }
  pagination: {
    page: number
    pageSize: number
  }
}) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_price, param)
}

export const export_profileprice = async (params: string) => {
  return await axios(ReqMethodsProps.post, endpoint.exportPrice, { type: params })
}

export const update_ogprofile = async (params: any) => {
  return await axios(ReqMethodsProps.post, endpoint.update_profile, params)
}

export const get_ogprofile = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_profile)
}
