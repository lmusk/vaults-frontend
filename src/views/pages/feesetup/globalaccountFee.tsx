// ** React Imports
import { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import {
  MenuItem,
  Stack,
  Button,
  DialogContentText,
  DialogActions,
  CardHeader
} from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import toast from 'react-hot-toast'
import { LoadingContext } from 'src/context/LoadingContext'
// ** API Imports
import { update_localfee, create_localfee, delete_localfee, get_localfee } from 'src/_api'


import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { createCommonFeeParams, updateCommonFeeParams, updateLocalFeeParams } from 'src/types/apps/feesetupType'


const schema = yup.object().shape({
  item: yup.string().required(),
  currency: yup.string().required(),
  price: yup.number().required(),
})

const defaultValues = {
  item: '',
  currency: '',
  price: 0,
}

interface LocalFeeItem {
  id: string
  item: string
  currency: string
  price: number
}

interface LocalFeeData {
  item: string
  currency: string
  price: number
}

interface CellType {
  row: LocalFeeItem
}

const defaultColumns: GridColDef[] = [
  {
    flex: 0.1,
    field: 'item',
    minWidth: 200,
    headerName: 'item',
    renderCell: ({ row }: CellType) => (
      <CustomChip
        rounded
        skin='light'
        size='small'
        label={row.item}
        sx={{ textTransform: 'capitalize' }}
      />
    )
  },
  {
    flex: 0.1,
    field: 'currency',
    minWidth: 200,
    headerName: 'currency',
    renderCell: ({ row }: CellType) => (
      <CustomChip
        rounded
        skin='light'
        size='small'
        label={row.currency}
        sx={{ textTransform: 'capitalize' }}
      />
    )
  },
  {
    flex: 0.1,
    field: 'price',
    minWidth: 200,
    headerName: 'price',
    renderCell: ({ row }: CellType) => (
      <CustomChip
        rounded
        skin='light'
        size='small'
        label={row.price}
        sx={{ textTransform: 'capitalize' }}
      />
    )
  }
]
const LocalFees = () => {
  // ** State

  const [update, setUpdate] = useState<Boolean>(false)

  const [item, setItem] = useState<LocalFeeItem>({
    item: '',
    currency: '',
    price: 0,
    id: '',
  })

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

  const onSubmit = async (data: LocalFeeData) => {
    if (update) {
      const param: updateLocalFeeParams = {
         ...data, _id: item.id 
      }
      setLoading(true)
      const rdata = await update_localfee(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      const param = data
      setLoading(true)
      const rdata = await create_localfee(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully created.')
        setData(rdata.data)
      }
    }
    handleAddDialogToggle()
  }

  const { setLoading } = useContext(LoadingContext)

  const [data, setData] = useState([])

  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [openadd, setOpenadd] = useState<boolean>(false)

  const handleDeleteManage = (row: LocalFeeItem) => {
    handleDialogToggle()
    setItem(row)
  }

  const handleEditManage = (row: LocalFeeItem) => {
    setOpenadd(!openadd)
    setItem(row)
    setUpdate(true)
  }

  const handleDialogToggle = () => {
    setOpen(!open)
  }

  const handleAddDialogToggle = () => {
    setUpdate(false)
    setOpenadd(!openadd)
  }

  const deleteCommonfee = async () => {
    const rdata = await delete_localfee({id: item.id})
    if (rdata.status) {
      setOpen(!open)
      toast.success('successfully deleted.')
      setData(rdata.data)
    } else {
    }
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton color='success' onClick={() => handleEditManage(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton color='error' onClick={() => handleDeleteManage(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
        </Box>
      )
    },

    ...defaultColumns
  ]

  const init = useCallback(async () => {
    setLoading(true)
    const rdata = await get_localfee()
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [])

  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    if (update && item) {
      setValue('item', item.item)
      setValue('currency', item.currency)
      setValue('price', item.price)
    }
  }, [update, item])


  return (
    <>
      <Grid item xs={12}>
        <Card>
          <Stack direction='row' alignItems='center'>
            <CardHeader title='Local Pricing Fees' />
            <Button type='button' variant='contained' onClick={handleAddDialogToggle}>
              {update ? 'Update' : 'Add New'} Local Fee
            </Button>
          </Stack>
          <DataGrid
            autoHeight
            rows={data}
            columns={columns}
            disableRowSelectionOnClick
            hideFooterPagination={true}
          />
          
        </Card>
      </Grid>

      <Dialog
        maxWidth='md'
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={handleDialogToggle}
        open={open}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>It will be deleted from DB</DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={handleDialogToggle}>
            Disagree
          </Button>
          <Button color='success' onClick={deleteCommonfee}>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog fullWidth maxWidth='md' onClose={handleAddDialogToggle} open={openadd}>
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
              // maxWidth: 360,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <Grid sx={{ width: '100%' }}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Controller
                  name='item'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      fullWidth
                      value={value}
                      sx={{ mb: 4 }}
                      // disabled={update}
                      label='item'
                      onChange={onChange}
                      placeholder='item'
                      error={Boolean(errors.item)}
                      {...(errors.item && { helperText: errors.item.message })}
                    />
                  )}
                />
                <Controller
                  name='price'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      type='number'
                      fullWidth
                      value={value}
                      sx={{ mb: 4 }}
                      label='price'
                      onChange={onChange}
                      placeholder='price'
                      error={Boolean(errors.price)}
                      {...(errors.price && { helperText: errors.price.message })}
                    />
                  )}
                />
                <Controller
                  name='currency'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      fullWidth
                      value={value}
                      sx={{ mb: 4 }}
                      label='currency'
                      onChange={onChange}
                      placeholder='currency'
                      error={Boolean(errors.currency)}
                      {...(errors.currency && { helperText: errors.currency.message })}
                    />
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
                      handleAddDialogToggle()
                      reset()
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </form>
            </Grid>
          </Box>
          
        </DialogContent>
      </Dialog>
    </>
  )
}

export default LocalFees
