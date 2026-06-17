// ** React Imports
import { useEffect } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DatePicker from 'react-datepicker'

import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import toast from 'react-hot-toast'
import * as yup from 'yup'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { updateLoan } from 'src/_api/loanmanage'
import { Loan } from 'src/types/apps/loanTypes'
import 'react-datepicker/dist/react-datepicker.css'

const statusOptions = ['due', 'active', 'closed']

const schema = yup.object().shape({
  purpose: yup.string().required(),
  amount: yup.number().required(),
  interest: yup.number().required(),
  months: yup.number().required(),
  nextAt: yup.date().required(),
  startedAt: yup.date().required(),
  status: yup.string().required()
})

const defaultValues = {
  purpose: '',
  months: 0,
  amount: 0,
  interest: 0,
  status: '',
  nextAt: new Date(),
  startedAt: new Date()
}

const CreatePlayer = ({ getData, update, item, handleDialogToggle, open }: any) => {
  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data: Partial<Loan>) => {
    if (update) {
      const res = await updateLoan(item._id, data)
      if (res.status) {
        toast.success('successfully updated.')
        getData()
      }
    }
    handleDialogToggle()
  }

  useEffect(() => {
    if (update && item) {
      setValue('purpose', item.purpose)
      setValue('amount', item.amount)
      setValue('interest', item.interest)
      setValue('status', item.status)
      setValue('months', item.months)
      setValue('nextAt', item.nextAt)
      setValue('startedAt', item.startedAt)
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
            {update ? 'Update' : 'Create'}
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
                name='purpose'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='purpose'
                    onChange={onChange}
                    placeholder='purpose'
                    error={Boolean(errors.purpose)}
                    {...(errors.purpose && { helperText: errors.purpose.message })}
                  />
                )}
              />
              <Controller
                name='amount'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='amount'
                    onChange={onChange}
                    placeholder='amount'
                    error={Boolean(errors.amount)}
                    {...(errors.amount && { helperText: errors.amount.message })}
                  />
                )}
              />
              <Controller
                name='interest'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='interest'
                    onChange={onChange}
                    placeholder='interest'
                    error={Boolean(errors.interest)}
                    {...(errors.interest && { helperText: errors.interest.message })}
                  />
                )}
              />
              <Controller
                name='months'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='months'
                    onChange={onChange}
                    placeholder='months'
                    error={Boolean(errors.months)}
                    {...(errors.months && { helperText: errors.months.message })}
                  />
                )}
              />

              <Controller
                name='startedAt'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <DatePicker
                    dateFormat='MM/dd/yyyy h:mm aa'
                    timeFormat='HH:mm'
                    showTimeSelect
                    timeIntervals={15}
                    selected={new Date(value)}
                    onChange={onChange}
                    customInput={
                      <CustomTextField
                        sx={{ mb: 4, width: '100%', '& .MuiInputBase-root': { width: '100%' } }}
                        label='Start Date'
                        error={Boolean(errors.startedAt)}
                        {...(errors.startedAt && { helperText: errors.startedAt.message })}
                      />
                    }
                  />
                )}
              />

              <Controller
                name='nextAt'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <DatePicker
                    dateFormat='MM/dd/yyyy h:mm aa'
                    timeFormat='HH:mm'
                    showTimeSelect
                    timeIntervals={15}
                    selected={new Date(value)}
                    onChange={onChange}
                    customInput={
                      <CustomTextField
                        sx={{ mb: 4, width: '100%', '& .MuiInputBase-root': { width: '100%' } }}
                        label='Next Date'
                        error={Boolean(errors.nextAt)}
                        {...(errors.nextAt && { helperText: errors.nextAt.message })}
                      />
                    }
                  />
                )}
              />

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

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update' : 'Create'}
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
