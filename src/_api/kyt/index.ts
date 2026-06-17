import axios from 'src/_axios'
import uploaderaxios from 'src/_axios/uploader'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { getFlaggedParams } from './typte'

export const get_flagged_transactions = async (params: getFlaggedParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_flaggedTransaction, params)
}