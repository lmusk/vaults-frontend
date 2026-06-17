import { useContext, useEffect, useState } from 'react'
import { Typography, DialogTitle, DialogContent, Dialog, Button, Box, MenuItem } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'
// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { LoadingContext } from 'src/context/LoadingContext'
import { process_masterstatement } from 'src/_api'
import toast from 'react-hot-toast'

interface StatementData {
  billing_id: string
}

const schema = yup.object().shape({
  billing_id: yup.string().required('Bank is required'),
})

const defaultValues = {
  billing_id: ''
}

const CreateStatement = ({
  update,
  item,
  handleDialogToggle,
  open,
  billingorglist,
  getData

}: any) => {

  const { setLoading } = useContext(LoadingContext)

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

  const [BillingItem, setBillingItem] = useState<any>(null)

  const onSubmit = async (data: StatementData) => {
    setLoading(true)
    const rdata = await process_masterstatement({ billing_id: data.billing_id, master_id: item.id })
    setLoading(false)
    if (rdata.status) {
      toast.success("Successfully")
      getData()
    } else {
      toast.error("Failed")
    }
    // if (update) {
    //   const param: updateStatementParams = {
    //     pagination: paginationModel,
    //     params: {
    //       ...data,
    //       trxDesp1: 'TRANSFER',
    //       date: date.toDate(),
    //       valueDate: valueDate.toDate(),
    //       id: item.id
    //     }
    //   }
    //   setLoading(true)
    //   const rdata = await update_statement(param)
    //   setLoading(false)
    //   if (rdata.status) {
    //     toast.success('successfully updated.')
    //     setData(rdata.data)
    //   }
    // } else {
    //   const param: createStatementParams = {
    //     params: {
    //       ...data,
    //       trxDesp1: 'TRANSFER',
    //       date: date ? date.toDate() : null,
    //       valueDate: valueDate ? valueDate.toDate() : null
    //     },
    //     pagination: paginationModel
    //   }
    //   setLoading(true)
    //   const rdata = await create_statement(param)
    //   setLoading(false)
    //   if (rdata.status) {
    //     toast.success('successfully created.')
    //     setData(rdata.data)
    //   }
    // }
    handleDialogToggle()
  }

  // useEffect(() => {
  // }, [BillingItem])

  // useEffect(() => {
  //   if (item) {
  //     setValue('billing_id', item.billing_id?._id)
  //   }
  // }, [update, item])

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
            Process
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
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
              <Controller
                name='billing_id'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Billing Scheme'
                    onChange={(e) => {
                      onChange(e);
                      setBillingItem(billingorglist.find((item: any) => item._id === e.target.value) || null);
                    }}
                    error={Boolean(errors.billing_id)}
                    {...(errors.billing_id && { helperText: errors.billing_id.message })}
                  >
                    {billingorglist.map((item: any, index: number) => (
                      <MenuItem key={index} value={item._id}>
                        {item.name}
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

export default CreateStatement
