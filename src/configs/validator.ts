import toast from "react-hot-toast"

export const ValidateIPaddress = (ipaddress: string) => {
  if (/^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(ipaddress)) {
    return (true)
  }
  // alert("You have entered an invalid IP address!")  
  toast.error("You have entered an invalid IP address!")
  return (false)
}

export const ValidatePassword = (password: string) => {
  if (password.length < 8) {
    toast.error('password must be at least 8 characters');
    return false
  }
  if (!password.match(/\d/) || !password.match(/[a-zA-Z]/)) {
    toast.error('password must contain at least 1 letter and 1 number');
    return false
  }
  return true;
}