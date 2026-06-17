// ** React Imports
import { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import { Button, IconButton, MenuItem, Stack } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'

import Icon from 'src/@core/components/icon'
import toast from 'react-hot-toast'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'

// ** Custom Component Import
import { LoadingContext } from 'src/context/LoadingContext'
// ** API Imports
import { getAllCheckoutByPagination, getCheckoutsBySearch, get_currencyList, refreshTransaction } from 'src/_api'
import { CheckoutType, apidomain, pageSizeOptions } from 'src/configs'

interface TransactionItem {
  _id: string
  wallet_id: string
  checkout_id: string
  amount: number
  currency: string
  status: string
  createdAt: any
  playerDetails: any
  walletDetails: any
}

interface CellType {
  row: TransactionItem
}

const colors: any = {
  [CheckoutType.pending]: 'info',
  [CheckoutType.completed]: 'success',
  [CheckoutType.expired]: 'error'
}

const defaultColumns: GridColDef[] = [
  {
    flex: 0.1,
    field: 'checkout_id',
    minWidth: 100,
    headerName: 'transaction id',
    renderCell: ({ row }: CellType) => (
      <>
        <Stack>{row.checkout_id}</Stack>
      </>
    )
  },
  {
    flex: 0.1,
    field: 'playerDetails.username',
    minWidth: 100,
    headerName: 'user name',
    renderCell: ({ row }: CellType) => (
      <>
        <Stack>{row.playerDetails.username}</Stack>
      </>
    )
  },
  {
    flex: 0.1,
    field: 'amount',
    minWidth: 100,
    headerName: 'deposit amount',
    renderCell: ({ row }: CellType) => (
      <>
        <Stack>{row.amount}</Stack>
      </>
    )
  },
  {
    flex: 0.1,
    field: 'currency',
    minWidth: 100,
    headerName: 'currency',
    renderCell: ({ row }: CellType) => (
      <>
        <Stack>{row.currency}</Stack>
      </>
    )
  },
  {
    flex: 0.1,
    field: 'status',
    minWidth: 200,
    headerName: 'status',
    renderCell: ({ row }: CellType) => (
      <CustomChip
        rounded
        skin='light'
        size='small'
        label={row.status}
        color={colors[row.status]}
        sx={{ textTransform: 'capitalize' }}
      />
    )
  },
  {
    flex: 0.1,
    field: 'createdAt',
    minWidth: 100,
    headerName: 'created at',
    renderCell: ({ row }: CellType) => (
      <>
        <Stack>{row.createdAt}</Stack>
      </>
    )
  }
]
const Transaction = () => {
  // ** State

  const { setLoading } = useContext(LoadingContext)
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const handleChange = (event: ChangeEvent<unknown>, value: number) => {
    if (value - 1 >= 0) {
      setPaginationModel(prev => {
        return {
          ...prev,
          page: value - 1
        }
      })
    }
  }

  const handleRefreshTransaction = async (row: TransactionItem) => {

    setLoading(true)
    const rdata = await refreshTransaction({params:{transaction_id: row.checkout_id}, pagination: paginationModel})
    if(rdata.status) {
      toast.success('successfully updated.')
      setData(rdata.data)
    }
    setLoading(false)
  }

  interface SearchProps{
    username?:string
    amount?:number
    currency?:string
    status?:string
    createdAt?:string
  }

  const handleSearchClick = async () => {
    const params: SearchProps = {
      username: username,
      amount: amount,
      currency: currency,
      status: status,
      createdAt: createAt,
    }

    setLoading(true)
    const rdata = await getCheckoutsBySearch({params: params, pagination: paginationModel})
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  } 

  const columns: GridColDef[] = [
    {
        flex: 0.15,
        minWidth: 150,
        sortable: false,
        field: 'actions',
        headerName: 'Actions',
        renderCell: ({ row }: CellType) => (
          (row.status == 'CREATED' || row.status == 'PENDING') && 
            <Box sx={{ display: 'flex', alignItems: 'center'}}>
                <IconButton color='success' onClick={() => handleRefreshTransaction(row)}>
                    <Icon icon='tabler:refresh' />
                </IconButton>

            </Box>
        )
    },

    ...defaultColumns
]

  const [username, setUsername] = useState<string>('')
  const [amount, setAmount] = useState<number>(0)
  const [currency, setCurrency] = useState<string>('')
  const [status, setStatus] = useState<string>('')
  const [createAt, setCreateAt] = useState<string | undefined>('')

  const [currencyList, setCurrencyList] = useState<any[]>([])

  const init = useCallback(async () => {
    setLoading(true)
    const rdata = await getAllCheckoutByPagination({ pagination: paginationModel })
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel])

  useEffect(() => {
    init()
  }, [init])

  const getCurrency = useCallback(async () => {
    const rdata = await get_currencyList()
    setLoading(false)
    if (rdata.status) {
      setCurrencyList(rdata.data)
    }
  }, [paginationModel])

  useEffect(() => {
    getCurrency()
  }, [getCurrency])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Transactoin List
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box display={'flex'} sx={{ padding: '0.5rem' }}>
              <Stack display={'flex'}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: 'flex' }}
                  onChange={e => {
                    setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value) })
                  }}
                >
                  {pageSizeOptions &&
                    pageSizeOptions.map((item: any, i) => (
                      <MenuItem value={item} key={i}>
                        {item}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Stack>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>

            <Stack direction='row' alignItems='center' sx={{ padding: '0.5rem', gap: '1rem' }}>
              <CustomTextField
                sx={{ mx: '10px' }}
                placeholder='User Name'
                onChange={e => setUsername(e.target.value)}
              />
              <CustomTextField
                type='number'
                sx={{ mx: '10px' }}
                placeholder='Amount'
                onChange={e => setAmount(parseInt(e.target.value))}
              />
              <CustomTextField
                select
                sx={{ mx: '10px' }}
                placeholder='Currency'
                onChange={e => setCurrency(e.target.value)}
              >
                {currencyList.map((item: any, i) => (
                  <MenuItem value={item.label} key={i}>
                    {item.label}
                  </MenuItem>
                ))}
              </CustomTextField>
              <CustomTextField
                select
                sx={{ mx: '10px' }}
                placeholder='Status'
                onChange={e => setStatus(e.target.value)}
              >
                {Object.values(CheckoutType).map((item: string, i) => (
                  <MenuItem value={item} key={i}>
                    {item}
                  </MenuItem>
                ))}
              </CustomTextField>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker onChange={newValue => setCreateAt(newValue?.format('YYYY-MM-DD').toString())} />
              </LocalizationProvider>
              <Button variant='contained' color='primary'  onClick={handleSearchClick}>
                Search
              </Button>
            </Stack>
            <DataGrid
              autoHeight
              rows={data.data}
              getRowId={row => row._id}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box display={'flex'} sx={{ padding: '0.5rem' }}>
              <Stack display={'flex'}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: 'flex' }}
                  onChange={e => {
                    setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value) })
                  }}
                >
                  {pageSizeOptions &&
                    pageSizeOptions.map((item: any, i) => (
                      <MenuItem value={item} key={i}>
                        {item}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Stack>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default Transaction
