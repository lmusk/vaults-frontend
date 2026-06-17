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

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
// import TableHeader from 'src/views/apps/permissions/TableHeader'
import CustomTextField from 'src/@core/components/mui/text-field'

import MonthlyFee from 'src/views/pages/feesetup/monthlyFee'

// ** Custom Component Import
import * as yup from 'yup'

import {
  create_feemapping,
  delete_feemapping,
  get_allfeecountries,
  get_allPlayer,
  get_feemapping,
  get_feepricing_by_country,
  update_feemapping
} from 'src/_api'
import toast from 'react-hot-toast'
import { CardHeader, DialogActions, DialogContentText, MenuItem, TextField } from '@mui/material'

import { LoadingContext } from 'src/context/LoadingContext'
import {
  createFeemappingParams,
  deleteFeemappingParams,
  FeesetupPricingType,
  updateFeemappingParams,
} from 'src/types/apps/feesetupType'
import { useTheme } from '@mui/system'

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

const FeesMapping = () => {
  // ** State

  const router = useRouter()
  const { setLoading } = useContext(LoadingContext)

  const [data, setData] = useState<any[]>([])

  const [item, setItem] = useState<FeesetupPricingType>({
    servicename: '',
    methodname: '',
    note: '',
    countryId: {},
    id: ''
  })
  // ** State
  const [update, setUpdate] = useState<boolean>(false)

  const [customers, setCustomers] = useState<any[]>([])
  const [currentcustomer, setCurrentcustomer] = useState<string>('')
  const [feecountries, setFeecountries] = useState<any[]>([])
  const [currentcountry, setCurrentcountry] = useState<string>('')

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const [feecanedit, setFeecanedit] = useState<boolean>(false)

  const [fixedFee, setFixedFee] = useState<number>(0)
  const [percentFee, setPercentFee] = useState<number>(0)
  const [pricingId, setPricingId] = useState<string>('')

  const handleClickOpen = () => setConfirmationopen(true)

  const handleClose = () => setConfirmationopen(false)

  const handleEditFee = (row: FeesetupPricingType) => {
    setFeecanedit(true)
    setItem(row)
    setFixedFee(row?.fee?.fixedFee)
    setPercentFee(row?.fee?.percentFee)
    setPricingId(row.id)
  }

  const handleDeleteFee = (row: FeesetupPricingType) => {
    handleClickOpen()
    setItem(row)
  }

  const handlePlayerChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setCurrentcustomer(e.target.value)
    const feeData = await get_feemapping({ playerId: e.target.value, countryId: currentcountry })
      if (feeData.status) {
        const feeMap = feeData.data.reduce((acc: any, item: any) => {
          if (!acc[item.pricingId.id]) {
            acc[item.pricingId.id] = {};
          }
          acc[item.pricingId.id].fee = { fixedFee: item.fixedFee, percentFee: item.percentFee }
          acc[item.pricingId.id].mappingId = item.id
          return acc
        }, {})


        const updatedData: any[] = data.map((item: any) => ({
          ...item,
          fee: feeMap[item.id]?.fee || null, // Add fee if it exists, otherwise null or 0
          mappingId: feeMap[item.id]?.mappingId || null,
        }))

        setData(updatedData)
      }
  }

  const handleCountryChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setCurrentcountry(e.target.value)
    const rdata = await get_feepricing_by_country(e.target.value)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const onSubmit = async () => {
    if (fixedFee > 0 || percentFee > 0) {
      let feeData: any

      if (item.mappingId) {
        //if update
        const params: updateFeemappingParams = {
          playerId: currentcustomer,
          countryId: currentcountry,
          id: item.mappingId,
          fixedFee: fixedFee,
          percentFee: percentFee
        }

        feeData = await update_feemapping(params)
      } else {
        // if add
        const params: createFeemappingParams = {
          playerId: currentcustomer,
          countryId: currentcountry,
          pricingId: pricingId,
          fixedFee: fixedFee,
          percentFee: percentFee
        }
        feeData = await create_feemapping(params)
      }

      if (feeData.status) {
        const feeMap = feeData.data.reduce((acc: any, item: any) => {
          if (!acc[item.pricingId.id]) {
            acc[item.pricingId.id] = {};
          }
          acc[item.pricingId.id].fee = { fixedFee: item.fixedFee, percentFee: item.percentFee }
          acc[item.pricingId.id].mappingId = item.id
          return acc
        }, {})


        const updatedData: any[] = data.map((item: any) => ({
          ...item,
          fee: feeMap[item.id]?.fee || null, // Add fee if it exists, otherwise null or 0
          mappingId: feeMap[item.id]?.mappingId || null,
        }))

        setData(updatedData)
        setFeecanedit(false)
      }
    } else {
      setFeecanedit(false)
    }
  }

  const onDeleteSubmit = async () => {
    const params: deleteFeemappingParams = {
      countryId: currentcountry,
      playerId: currentcustomer,
      id: item?.mappingId || ''
    }
    const feeData = await delete_feemapping(params)
    if (feeData.status) {
      toast.success('successfully deleted.')

      const feeMap = feeData.data.reduce((acc: any, item: any) => {
        if (!acc[item.pricingId.id]) {
          acc[item.pricingId.id] = {};
        }
        acc[item.pricingId.id].fee = { fixedFee: item.fixedFee, percentFee: item.percentFee }
        acc[item.pricingId.id].mappingId = item.id
        return acc
      }, {})


      const updatedData: any[] = data.map((item: any) => ({
        ...item,
        fee: feeMap[item.id]?.fee || null, // Add fee if it exists, otherwise null or 0
        mappingId: feeMap[item.id]?.mappingId || null,
      }))

      setData(updatedData)
    }
    handleClose()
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
    },
    {
      flex: 0.25,
      field: 'fixedFee',
      minWidth: 100,
      headerName: 'fixed fee',
      renderCell: ({ row }: CellType) =>
        !feecanedit ? (
          <Typography sx={{ color: 'text.secondary' }}>{row?.fee?.fixedFee} $</Typography>
        ) : (
          row.id == pricingId ? (
          <>
            <CustomTextField
              type='number'
              defaultValue={row?.fee?.fixedFee}
              name='fee'
              onChange={e => setFixedFee(parseFloat(e.target.value))}
              placeholder='Fee'
              sx={{
                width: '70%',
                '& .MuiInputBase-root': {
                  borderTopRightRadius: 'unset!important',
                  borderBottomRightRadius: 'unset!important'
                }
              }}
            />
            <TextField
              size='small'
              variant="outlined" 
              value='$'
              disabled
              sx={{
                width: '30%',
                '& .MuiInputBase-root': {
                  borderTopLeftRadius: 'unset!important',
                  borderBottomLeftRadius: 'unset!important'
                }
              }}
            />
          </>) :
          (<Typography sx={{ color: 'text.secondary' }}>{row?.fee?.fixedFee} $</Typography>)
        )
    },
    {
      flex: 0.25,
      field: 'percentFee',
      minWidth: 100,
      headerName: 'percent fee',
      renderCell: ({ row }: CellType) =>
        !feecanedit ? (
          <Typography sx={{ color: 'text.secondary' }}>{row?.fee?.percentFee} %</Typography>
        ) : (
          row.id == pricingId ? (
          <>
            <CustomTextField
              type='number'
              defaultValue={row?.fee?.percentFee}
              name='fee'
              onChange={e => setPercentFee(parseFloat(e.target.value))}
              placeholder='Fee'
              sx={{
                width: '70%',
                '& .MuiInputBase-root': {
                  borderTopRightRadius: 'unset!important',
                  borderBottomRightRadius: 'unset!important'
                }
              }}
            />
            <TextField
              size='small'
              variant="outlined" 
              value='%'
              disabled
              sx={{
                width: '30%',
                '& .MuiInputBase-root': {
                  borderTopLeftRadius: 'unset!important',
                  borderBottomLeftRadius: 'unset!important'
                }
              }}
            />
          </> ) : (
            <Typography sx={{ color: 'text.secondary' }}>{row?.fee?.percentFee} %</Typography>
          )
        )
    }
  ]

  const columns: GridColDef[] = [
    ...defaultColumns,
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {!feecanedit ? (
            <IconButton onClick={() => handleEditFee(row)}>
              <Icon color='#594FB7' icon={row.fee ? 'tabler:edit' : 'tabler:plus'} />
            </IconButton>
          ) : (
            <IconButton onClick={() => onSubmit()}>
              <Icon color='#594FB7' fontSize={'2rem'} icon='tabler:device-floppy' />
            </IconButton>
          )}
          {row.fee ? (
            <IconButton onClick={() => handleDeleteFee(row)}>
              <Icon color='red' icon='tabler:trash' />
            </IconButton>
          ) : (
            ''
          )}
        </Box>
      )
    }
  ]

  const init = useCallback(async () => {
    const customerData = await get_allPlayer()
    let currentcustomer = '',
      currentcountry = ''
    if (customerData.status) {
      setCustomers(customerData.data)
      currentcustomer = customerData.data[0].value
      setCurrentcustomer(currentcustomer)
    }

    const countryData = await get_allfeecountries()
    if (countryData.status) {
      if (countryData.data.length == 0) {
        toast.error('There is NO countries for pricing service')
        router.replace('/remitences/feesetup/country/')
        return
      }
      setFeecountries(countryData.data)
      currentcountry = countryData.data[0].value
      setCurrentcountry(currentcountry)
      const rdata = await get_feepricing_by_country(currentcountry)
      if (rdata.status) {
        setData(rdata.data)
      }

      // get fees
      const feeData = await get_feemapping({ playerId: currentcustomer, countryId: currentcountry })
      if (feeData.status) {
        const feeMap = feeData.data.reduce((acc: any, item: any) => {
          if (!acc[item.pricingId.id]) {
            acc[item.pricingId.id] = {};
          }
          acc[item.pricingId.id].fee = { fixedFee: item.fixedFee, percentFee: item.percentFee }
          acc[item.pricingId.id].mappingId = item.id
          return acc
        }, {})


        const updatedData: any[] = rdata.data.map((item: any) => ({
          ...item,
          fee: feeMap[item.id]?.fee || null, // Add fee if it exists, otherwise null or 0
          mappingId: feeMap[item.id]?.mappingId || null,
        }))

        setData(updatedData)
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
              <CustomTextField select value={currentcustomer} label='Select a player' onChange={handlePlayerChange}>
                {customers.map((item: any) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.username}
                  </MenuItem>
                ))}
              </CustomTextField>
              <CustomTextField select value={currentcountry} label='select ' onChange={handleCountryChange}>
                {feecountries.map((item: roleItemProps) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.countryname}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Box>
            <DataGrid autoHeight rows={data} columns={columns} disableRowSelectionOnClick hideFooterPagination={true} />
          </Card>
        </Grid>
      </Grid>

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

export default FeesMapping
