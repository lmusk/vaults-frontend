export default {
  meEndpoint: '/auth/me',
  loginEndpoint: '/auth/login',
  forgotpasswordEndpoint: '/auth/forgotpassword',
  checkTokenEndpoint: '/auth/checkToken',
  resetPasswordEndpoint: '/auth/resetPassword',
  registerEndpoint: '/auth/register',
  storageTokenKeyName: 'accessToken',
  onTokenExpiration: 'refreshToken' // logout | refreshToken
}
