// ** React Imports
import { useContext, useEffect, useState } from 'react'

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

import toast from 'react-hot-toast'
import { createPlayerParams, updatePlayerParams } from 'src/types/apps/playerTypes'
import { create_player, update_player, allget_permissionPlayer, get_currencyList } from 'src/_api'
import { statusOptions } from 'src/configs'
import { InputAdornment, MenuItem } from '@mui/material'
import { LoadingContext } from 'src/context/LoadingContext'

interface roleItemProps {
  label: string
  value: string
}

interface currencyItemProps {
  label: string
  value: string
}

interface UserData {
  username: string
  email: string
  password?: string
  firstname: string
  lastname: string
  mobilenumber: string
  status: string
  permissionplayerid: string
  currencyid: string
}

const schema = yup.object().shape({
  username: yup.string().required(),
  email: yup.string().email().required(),
  password: yup.string().optional(),
  firstname: yup.string().required(),
  lastname: yup.string().required(),
  mobilenumber: yup.string().length(10).required(),
  balance: yup.string().optional(),
  status: yup.string().required(),
  permissionplayerid: yup.string().required()
})

const defaultValues = {
  username: '',
  email: '',
  password: '',
  firstname: '',
  lastname: '',
  mobilenumber: '',
  balance: '',
  status: '',
  permissionplayerid: '',
  currencyid: ''
}

const CreatePlayer = ({ admins, paginationModel, setData, update, setUpdate, item, handleDialogToggle, open }: any) => {
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [permissionsPlayers, setPermissionsPlayers] = useState([])
  const [currencyList, setCurrencyList] = useState([])

  const {setLoading} = useContext(LoadingContext)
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
    if (update) {
      const param: updatePlayerParams = {
        pagenation: paginationModel,
        user: { ...data, _id: item._id }
      }
      setLoading(true)
      const rdata = await update_player(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      if (!data.password || data.password.length < 6) {
        setError('password', {
          type: 'manual',
          message: 'Password is invalid. It have to 6 charater more than.'
        })
        return
      }
      const param: createPlayerParams = {
        user: data,
        pagenation: paginationModel
      }
      setLoading(true)
      const rdata = await create_player(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully created.')
        setData(rdata.data)
      }
    }
    handleDialogToggle()
  }

  const load_permission = async () => {
    const rdata = await allget_permissionPlayer()
    if (rdata.status) {
      setPermissionsPlayers(rdata.data)
    }
    
    const currencyList = await get_currencyList()
    if (currencyList.status) {
      setCurrencyList(currencyList.data)
    }
  }

  useEffect(() => {
    load_permission()
  }, [])

  useEffect(() => {
    if (update && item) {
      setValue('username', item.username)
      setValue('firstname', item.firstname)
      setValue('lastname', item.lastname)
      setValue('status', item.status)
      setValue('email', item.email)
      setValue('mobilenumber', item.mobilenumber)
      setValue('permissionplayerid', item.permissionplayerid._id)
      setValue('currencyid', item.currencyid.id)
    }
  }, [update, item])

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
            {update ? 'Update' : 'Add New'} Partner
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
                name='username'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    disabled={update}
                    label='username'
                    onChange={onChange}
                    placeholder='username'
                    error={Boolean(errors.username)}
                    {...(errors.username && { helperText: errors.username.message })}
                  />
                )}
              />
              <Controller
                name='firstname'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='firstname'
                    onChange={onChange}
                    placeholder='firstname'
                    error={Boolean(errors.firstname)}
                    {...(errors.firstname && { helperText: errors.firstname.message })}
                  />
                )}
              />
              <Controller
                name='lastname'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='lastname'
                    onChange={onChange}
                    placeholder='lastname'
                    error={Boolean(errors.lastname)}
                    {...(errors.lastname && { helperText: errors.lastname.message })}
                  />
                )}
              />
              <Controller
                name='mobilenumber'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='mobilenumber'
                    disabled={update}
                    onChange={onChange}
                    placeholder='mobilenumber'
                    error={Boolean(errors.mobilenumber)}
                    {...(errors.mobilenumber && { helperText: errors.mobilenumber.message })}
                  />
                )}
              />
              <Controller
                name='email'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='email'
                    disabled={update}
                    onChange={onChange}
                    placeholder='email'
                    error={Boolean(errors.email)}
                    {...(errors.email && { helperText: errors.email.message })}
                  />
                )}
              />
              {!update && (
                <Controller
                  name='password'
                  control={control}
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
              )}

              <Controller
                name='status'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select status'
                    onChange={onChange}
                    error={Boolean(errors.status)}
                    {...(errors.status && { helperText: errors.status.message })}
                  >
                    {statusOptions.map((item, i) => (
                      <MenuItem value={item} key={i}>
                        {item}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              {/* <Controller
                name='permissionplayerid'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select permission'
                    onChange={onChange}
                    error={Boolean(errors.permissionplayerid)}
                    {...(errors.permissionplayerid && { helperText: errors.permissionplayerid.message })}
                  >
                    {permissionsPlayers.map((item: roleItemProps) => (
                      <MenuItem key={item.value} value={item.value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              /> */}
              <Controller
                name='currencyid'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Currency'
                    onChange={onChange}
                    error={Boolean(errors.currencyid)}
                    {...(errors.currencyid && { helperText: errors.currencyid.message })}
                  >
                    {currencyList.map((item: roleItemProps) => (
                      <MenuItem key={item.value} value={item.value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update player' : 'Create player'}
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

export default CreatePlayer
