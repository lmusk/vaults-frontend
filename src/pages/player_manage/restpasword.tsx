// ** React Imports
import { useContext, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
// ** Icon Imports
import Icon from 'src/@core/components/icon'

import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import { InputAdornment } from '@mui/material'
import { LoadingContext } from 'src/context/LoadingContext'
import { reset_playerpassword } from 'src/_api'
import { resetUserPassParams } from 'src/types/apps/userTypes'
import toast from 'react-hot-toast'

interface UserData {
  password: string
  confirmpassword: string
}

const schema = yup.object().shape({
  password: yup.string().required(),
  confirmpassword: yup.string().required()
})

const defaultValues = {
  confirmpassword: '',
  password: ''
}

const UserManage = ({ setOpen, open, item }: any) => {
  // ** State

  const { setLoading } = useContext(LoadingContext)
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [confirmshowPassword, setconfirmShowPassword] = useState<boolean>(false)

  // ** State
  const handleDialogToggle = () => setOpen(!open)

  const {
    reset,
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data: UserData) => {
    if (!data.password || data.password.length < 6)
      return setError('password', {
        type: 'manual',
        message: 'Password is invalid. It must have more than 6 charaters at least.'
      })
    if (data.confirmpassword !== data.password)
      return setError('confirmpassword', { type: 'manual', message: 'Retype the password like above' })
    const param: resetUserPassParams = {
      _id: item._id,
      password: data.password
    }
    const rdata = await reset_playerpassword(param)
    if (rdata.status) {
      toast.success('successfully updated.')
    } else {
      toast.error(rdata.message)
    }
    handleDialogToggle()
  }

  return (
    <>
      <Dialog fullWidth maxWidth='sm' onClose={handleDialogToggle} open={open}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            Rest Password
          </Typography>
        </DialogTitle>
        <DialogContent
          sx={{
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Box
            sx={{
              mt: 4,
              mx: 'auto',
              width: '100%',
              maxWidth: 360,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='password'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange, onBlur } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    onBlur={onBlur}
                    label='Password'
                    onChange={onChange}
                    sx={{ mb: 4 }}
                    id='auth-login-v2-password'
                    error={Boolean(errors.password)}
                    {...(errors.password && { helperText: errors.password.message })}
                    type={showPassword ? 'text' : 'password'}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton
                            edge='end'
                            onMouseDown={e => e.preventDefault()}
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            <Icon fontSize='1.25rem' icon={showPassword ? 'tabler:eye' : 'tabler:eye-off'} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />
              <Controller
                name='confirmpassword'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange, onBlur } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    onBlur={onBlur}
                    label='Confirm password'
                    onChange={onChange}
                    sx={{ mb: 4 }}
                    id='auth-login-v2-password'
                    error={Boolean(errors.confirmpassword)}
                    {...(errors.confirmpassword && { helperText: errors.confirmpassword.message })}
                    type={confirmshowPassword ? 'text' : 'password'}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton
                            edge='end'
                            onMouseDown={e => e.preventDefault()}
                            onClick={() => setconfirmShowPassword(!confirmshowPassword)}
                          >
                            <Icon fontSize='1.25rem' icon={confirmshowPassword ? 'tabler:eye' : 'tabler:eye-off'} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />
              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  Reset Passowrd
                </Button>
                <Button
                  type='reset'
                  variant='tonal'
                  color='secondary'
                  onClick={() => {
                    handleDialogToggle()
                    reset()
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </form>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default UserManage
