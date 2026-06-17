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
import DatePicker from 'react-datepicker'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'

import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import { InputAdornment } from '@mui/material'
import { orgreset_userexpdate } from 'src/_api'
import { resetUserExpDatePassParams, resetUserPassParams } from 'src/types/apps/userTypes'
import toast from 'react-hot-toast'
import { useLoading } from 'src/hooks/useAuth'

interface UserData {
  password_expired_at: Date
}

const schema = yup.object().shape({
  password_expired_at: yup.date().required(),
})

const defaultValues = {
  password_expired_at: new Date(),
}

const ResetPasswordExpireDate = ({ setOpen, open, item, init }: any) => {
  // ** State
  const handleDialogToggle = () => setOpen(!open)

  const { setLoading } = useLoading()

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
    // if (!data.password || data.password.length < 6)
    //   return setError('password', {
    //     type: 'manual',
    //     message: 'Password is invalid. It must have more than 6 charaters at least.'
    //   })
    // if (data.confirmpassword !== data.password)
    //   return setError('confirmpassword', { type: 'manual', message: 'Retype the password like above' })
    const param: resetUserExpDatePassParams = {
      _id: item._id,
      password_expired_at: data.password_expired_at
    }
    setLoading(true);
    const rdata = await orgreset_userexpdate(param)
    setLoading(false);
    if (rdata.status) {
      init()
      toast.success('successfully updated.')
    } else {
      toast.error(rdata.message)
    }
    handleDialogToggle()
  }

  useEffect(() => {
    setValue('password_expired_at', new Date(item.password_expired_at ? item.password_expired_at : Date.now()))
  }, [item])

  return (
    <>
      <Dialog fullWidth maxWidth='sm' onClose={handleDialogToggle} open={open} >
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            Reset Password Expired Date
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
              padding: "3rem 0rem",
              minHeight: 440,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='password_expired_at'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }: any) => (
                  <DatePickerWrapper>
                    <DatePicker
                      showYearDropdown
                      showMonthDropdown
                      onChange={onChange}
                      selected={value}
                      customInput={
                        <CustomTextField
                          fullWidth
                          value={value}
                          sx={{ mb: 4 }}
                          label='password expiry date'
                          onChange={onChange}
                          error={Boolean(errors.password_expired_at)}
                          {...(errors.password_expired_at && { helperText: errors.password_expired_at.message })}
                        />
                      }
                    />
                  </DatePickerWrapper>
                )}
              />
              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  Reset Expired Date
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

export default ResetPasswordExpireDate
