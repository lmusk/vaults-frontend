import axios, { AxiosInstance } from 'axios'
import toast from 'react-hot-toast'
import { ReqMethodsProps, VaultsURI } from 'src/configs'
import authConfig from 'src/configs/auth'
const instance: AxiosInstance = axios.create()

instance.interceptors.request.use(
  (config: any) => {
    config.baseURL = VaultsURI
    config.headers['Content-Type'] = 'application/json'
    return config
  },
  error => Promise.reject(error)
)

instance.interceptors.response.use(
  response => response,
  error => {
    const { response } = error
    if (response && response.status === 400) {
      toast.error(response.data.message)
    } else if (response && response.status === 500) {
      toast.error(response.data.message)
    } else if (response && response.status === 401) {
      toast.error(response.data.message)
      // store.dispatch(Logout({}));
    } else if (response && response.status === 413) {
      // snackbar(response.data, 'error');
    } else if (response && response.status === 429) {
      // snackbar(response.data, 'error');
    } else {
      console.error(response)
    }
    return Promise.reject(error)
  }
)

const _Vaults_API = async (method: ReqMethodsProps, endpoint: string, params?: any) => {
  const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)!
  let res: any = { status: false }

  let frontendUrl = typeof window !== 'undefined' ? window.location.pathname : null

  switch (method) {
    case ReqMethodsProps.get:
      await instance
        .get(endpoint, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          }
        })
        .then(response => {
          res = response.data
        })
        .catch(err => { })
      break
    case ReqMethodsProps.post:
      await instance
        .post(endpoint, params, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
            'X-Frontend-Url': frontendUrl?.slice(1),
            // FrontendIP: clientIp
          }
        })
        .then(response => {
          res = response.data
        })
        .catch(err => { })
      break
    case ReqMethodsProps.put:
      await instance
        .put(endpoint, params, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          }
        })
        .then(response => {
          res = response.data
        })
        .catch(err => { })
      break
    case ReqMethodsProps.delete:
      await instance
        .delete(endpoint, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          }
        })
        .then(response => {
          res = response.data
        })
        .catch(err => { })
      break
  }
  return res
}

export default _Vaults_API
