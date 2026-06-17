import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createCurrencyParams, deleteCurrencyParams, editCurrencyParams, getCurrencyParams, orderchangeCurrencyParams } from './type'

export const get_currency = async (param: getCurrencyParams) => {
    return await axios(ReqMethodsProps.post, endpoint.get_currency, param)
}

export const create_currency = async (params: createCurrencyParams) => {
    return await axios(ReqMethodsProps.post, endpoint.create_currency, params)
}

export const changeorder_currency = async (params: orderchangeCurrencyParams) => {
    return await axios(ReqMethodsProps.post, endpoint.orderchange_currency, params)
}

export const delete_currency = async (params: deleteCurrencyParams) => {
    return await axios(ReqMethodsProps.post, endpoint.delete_currency, params)
}

export const edit_currency = async (params: editCurrencyParams) => {
    return await axios(ReqMethodsProps.post, endpoint.edit_currency, params)
}

export const get_allcurrency = async () => {
    return await axios(ReqMethodsProps.get, endpoint.get_allcurrency, {})
  }