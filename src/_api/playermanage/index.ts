import axios from 'src/_axios'
import { ReqMethodsProps } from 'src/configs'
import {
  createPlayerParams,
  deletePlayerParams,
  getPlayersParams,
  updatePlayerParams,
  resetPlayerPassParams,
  CreditchangePlayerProps
} from 'src/types/apps/playerTypes'
import endpoint from './endpoint'

const get_players = async (params: getPlayersParams) => {
  return await axios(ReqMethodsProps.post, endpoint.get_players, params)
}

const get_allPlayer = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_allPlayer, {})
}

const create_player = async (params: createPlayerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.create_player, params)
}

const update_player = async (params: updatePlayerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.update_player, params)
}

const delete_player = async (params: deletePlayerParams) => {
  return await axios(ReqMethodsProps.post, endpoint.delete_player, params)
}

const reset_playerpassword = async (params: resetPlayerPassParams) => {
  return await axios(ReqMethodsProps.post, endpoint.reset_pass, params)
}

const get_admins = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_admins, {})
}

const get_currencyList = async () => {
  return await axios(ReqMethodsProps.get, endpoint.get_currencyList, {})
}

const change_playercredit = async (params: CreditchangePlayerProps) => {
  return await axios(ReqMethodsProps.post, endpoint.change_playercredit, params)
}

export {
  get_players,
  get_allPlayer,
  create_player,
  update_player,
  delete_player,
  get_admins,
  reset_playerpassword,
  get_currencyList,
  change_playercredit
}
