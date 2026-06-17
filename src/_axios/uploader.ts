import axios, { AxiosInstance } from 'axios'
import toast from 'react-hot-toast'
import { BaseURI, ReqMethodsProps } from 'src/configs'
import authConfig from 'src/configs/auth'

const Instance: AxiosInstance = axios.create()

Instance.interceptors.request.use(
    (config: any) => {
        config.baseURL = BaseURI
        config.headers['Content-Type'] = 'multipart/form-data';
        const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)
        if (storedToken) {
            config.headers.authorization = `Bearer ${storedToken}`;
        }
        return config
    },
    error => Promise.reject(error)
)

Instance.interceptors.response.use(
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

export default Instance