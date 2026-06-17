// ** React Imports
import { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

import { useRouter } from 'next/router'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DataGrid, GridColDef } from '@mui/x-data-grid'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Store Imports
// import { useDispatch, useSelector } from 'react-redux'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
// import TableHeader from 'src/views/apps/permissions/TableHeader'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Types Imports
// import { RootState, AppDispatch } from 'src/store'

// ** Types

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import {
  allget_permission,
  create_feepricing,
  create_user,
  delete_feepricing,
  delete_user,
  get_allfeecountries,
  get_feepricing_by_country,
  get_users,
  update_feepricing,
  update_user
} from 'src/_api'
import { statusOptions } from 'src/configs'
import toast from 'react-hot-toast'
import { DialogActions, DialogContentText, InputAdornment, MenuItem } from '@mui/material'
import { UserRowType, createUserParams, updateUserParams } from 'src/types/apps/userTypes'
import { ThemeColor } from 'src/@core/layouts/types'
import CustomChip from 'src/@core/components/mui/chip'
import { LoadingContext } from 'src/context/LoadingContext'
import { createFeepricingParams, FeesetupPricingType, updateFeepricingParams } from 'src/types/apps/feesetupType'
import { current } from '@reduxjs/toolkit'
import { count } from 'console'

interface FeepricingData {
  servicename: string
  methodname: string
  note?: string
}

interface roleItemProps {
  countryname: string
  value: string
}
const schema = yup.object().shape({
  servicename: yup.string().required(),
  methodname: yup.string().required(),
  note: yup.string()
  // countryId: yup.string()
})

interface CellType {
  row: FeesetupPricingType
}

const defaultColumns: GridColDef[] = [
  {
    flex: 0.25,
    field: 'servicename',
    minWidth: 100,
    headerName: 'service name',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.servicename}</Typography>
  },
  {
    flex: 0.25,
    field: 'methodname',
    minWidth: 100,
    headerName: 'method name',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.methodname}</Typography>
  },
  {
    flex: 0.25,
    field: 'note',
    minWidth: 100,
    headerName: 'note',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.note}</Typography>
  }
]

const FeesPricing = () => {
  // ** State

  const router = useRouter()
  const { setLoading } = useContext(LoadingContext)

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [data, setData] = useState([])

  const [item, setItem] = useState<FeesetupPricingType>({
    servicename: '',
    methodname: '',
    note: '',
    countryId: {},
    id: ''
  })
  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [update, setUpdate] = useState<boolean>(false)

  const [feecountries, setFeecountries] = useState<any[]>([])
  const [currentcountry, setCurrentcountry] = useState<string>('')

  const handleDialogToggle = () => setOpen(!open)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClickOpen = () => setConfirmationopen(true)

  const handleClose = () => setConfirmationopen(false)

  const defaultValues = {
    servicename: '',
    methodname: '',
    note: '',
    countryId: ''
  }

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

  const handleEditPermission = (row: FeesetupPricingType) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
    setValue('servicename', row.servicename)
    setValue('methodname', row.methodname)
    setValue('note', row?.note || '')
    setValue('countryId', row.countryId._id)
  }

  const handleDeletePermission = (row: FeesetupPricingType) => {
    handleClickOpen()
    setItem(row)
  }

  const handleCountryChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setCurrentcountry(e.target.value)
    const rdata = await get_feepricing_by_country(e.target.value)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const onSubmit = async (data: FeepricingData) => {
    if (update) {
      const param: updateFeepricingParams = {
        ...data,
        countryId : currentcountry,
        _id: item.id
      }
      const rdata = await update_feepricing(param)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      const param: createFeepricingParams = {
        ...data,
        countryId: currentcountry
      }
      const rdata = await create_feepricing(param)
      if (rdata.status) {
        toast.success('successfully created.')
        setData(rdata.data)
      }
    }
    handleDialogToggle()
  }

  const onDeleteSubmit = async () => {
    const rdata = await delete_feepricing({countryId: item.countryId, _id: item.id })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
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
          <IconButton onClick={() => handleEditPermission(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton onClick={() => handleDeletePermission(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
        </Box>
      )
    },
    ...defaultColumns
  ]

  const init = useCallback(async () => {
    const countryData = await get_allfeecountries()
    if (countryData.status) {
      if (countryData.data.length == 0) {
        toast.error('There is NO countries for pricing service')
        router.replace('/remitences/feesetup/country/')
        return
      }
      setFeecountries(countryData.data)
      const countryId = countryData.data[0].value
      setCurrentcountry(countryId)
      const rdata = await get_feepricing_by_country(countryId)
      if (rdata.status) {
        setData(rdata.data)
      }
    }
  }, [])
  
  useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Fees Setup
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}>Pricing service per country</Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box
              sx={{
                p: 5,
                pb: 3,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                columnGap: 4
              }}
            >
              <CustomTextField
                select
                value={currentcountry}
                onChange={handleCountryChange}
              >
                {feecountries.map((item: roleItemProps) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.countryname}
                  </MenuItem>
                ))}
              </CustomTextField>
              <Button
                variant='contained'
                onClick={() => {
                  handleDialogToggle()
                  setUpdate(false)
                }}
              >
                Add Pricing Fee
              </Button>
            </Box>
            <DataGrid autoHeight rows={data} columns={columns} disableRowSelectionOnClick hideFooterPagination={true} />
          </Card>
        </Grid>
      </Grid>

      <Dialog fullWidth maxWidth='sm' onClose={handleDialogToggle} open={open}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle
            component='div'
            sx={{
              textAlign: 'center',
              px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
              pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
            }}
          >
            <Typography variant='h3' sx={{ mb: 2 }}>
              {update ? 'Update' : 'Add New'} Pricing Fee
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
              <Controller
                name='servicename'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    // disabled={update}
                    label='service name'
                    onChange={onChange}
                    placeholder='servicename'
                    error={Boolean(errors.servicename)}
                    {...(errors.servicename && { helperText: errors.servicename.message })}
                  />
                )}
              />
              <Controller
                name='methodname'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='method name'
                    onChange={onChange}
                    placeholder='methodname'
                    error={Boolean(errors.methodname)}
                    {...(errors.methodname && { helperText: errors.methodname.message })}
                  />
                )}
              />
              <Controller
                name='note'
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='note'
                    onChange={onChange}
                    placeholder='note'
                    error={Boolean(errors.note)}
                    {...(errors.note && { helperText: errors.note.message })}
                  />
                )}
              />

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update Pricing Fee' : 'Create Pricing Fee'}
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
            </Box>
          </DialogContent>
        </form>
      </Dialog>

      <Dialog
        open={confirmationopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleClose()
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>It will be deleted from DB</DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={handleClose}>
            Disagree
          </Button>
          <Button color='success' onClick={onDeleteSubmit}>
            Agree
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default FeesPricing
