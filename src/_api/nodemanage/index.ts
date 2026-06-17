import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import endpoint from './endpoint'
import { createNodeTmpParams } from 'src/types/apps/nodeTypes'

export const get_templates = async () => {
  return await axios(ReqMethodsProps.post, endpoint.get_templates)
}
export const create_template_node = async (params: createNodeTmpParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_template_node, params)
}
export const get_template_nodes = async (params: {
  pagenation: {
    page: number
    pageSize: number
  }
}) => {
  return await axios(ReqMethodsProps.post, endpoint.get_template_nodes, params)
}
export const delete_node_template = async (params: createNodeTmpParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_node_template, params)
}
