
// ** MUI Imports
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
// ** Icon Imports
import CustomTextField from 'src/@core/components/mui/text-field'
// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import { change_playercredit } from 'src/_api'
import toast from 'react-hot-toast'
import { WalletType } from 'src/configs'

interface UserData {
  balance: string
}

const schema = yup.object().shape({
  balance: yup.string().optional()
})

const defaultValues = {
  balance: ''
}

const CreatePlayer = ({ handleBalanceDialogue, paginationModel, setData, update, item, balanceOpen, type }: any) => {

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
    const rdata = await change_playercredit({ _id: item._id, credit: Number(data.balance) * (WalletType.DEPOSIT === type ? 1 : -1), pagenation: paginationModel })
    if (rdata.status) {
      toast.success('successfully changed.')
      setData(rdata.data)
    } else {

    }
  }

  return (
    <>
      <Dialog fullWidth maxWidth='sm' onClose={handleBalanceDialogue} open={balanceOpen}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            Control Balance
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
                name='balance'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    disabled={update}
                    label='balance'
                    onChange={onChange}
                    placeholder='balance'
                    error={Boolean(errors.balance)}
                    {...(errors.balance && { helperText: errors.balance.message })}
                  />
                )}
              />
              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Change' : 'Change'}
                </Button>
                <Button
                  type='reset'
                  variant='tonal'
                  color='secondary'
                  onClick={() => {
                    handleBalanceDialogue()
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
