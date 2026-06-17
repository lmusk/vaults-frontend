// ** React Imports
import { useCallback, useState, useEffect, forwardRef, ChangeEvent } from 'react'

// ** MUI Imports
import {
  CardContent,
  Card,
  CardHeader,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  MenuItem,
  Pagination,
  Typography
} from '@mui/material'

// ** Custom Components Import
import { Grid } from '@mui/material'

import CustomChip from 'src/@core/components/mui/chip'
import { ThemeColor } from 'src/@core/layouts/types'

// ** Third Party Imports
import format from 'date-fns/format'
import addDays from 'date-fns/addDays'
import DatePicker from 'react-datepicker'

// ** Types
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import CustomTextField from 'src/@core/components/mui/text-field'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { pageSizeOptions, paymentStatusOptions } from 'src/configs'
import { get_currencyList, get_masterstatement, get_masterstatement_dashboard, get_org_users } from 'src/_api'
import { useAuth, useLoading } from 'src/hooks/useAuth'
import { Box, Stack, width } from '@mui/system'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { useTheme } from '@emotion/react'
import { subDays, subMonths, subWeeks } from 'date-fns'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { setLocale } from 'yup'

interface StatusType {
  [key: string]: ThemeColor
}

interface CellType {
  row: {
    id?: string
    // valueDate: Date | null
    valueDate: any
    transactionId: string
    processedstatus: string
    debit: number
    credit: number
    va_accountid?:any
  }
}

interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}


const TransactionTab = () => {

  const { user } = useAuth()
  const theme = useTheme()
  const { setLoading } = useLoading()


  // ** States
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [dateType, setDateType] = useState<string>('')
  const [query, setQuery] = useState<any>({
    dateFrom: subMonths(new Date(), 1),
    dateTo: new Date(),
    processedstatus: 'all',
    transactionId: '',
    credit: NaN,
    debit: NaN
  })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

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
  const getData = useCallback(async () => {
    setLoading(true)
    // if (query.dateFrom) query.dateFrom = String(query.dateFrom)
    // if (query.dateTo) query.dateTo = String(query.dateTo)
    const rdata = await get_masterstatement_dashboard({
      pagination: paginationModel,
      query
      // query: { ...query, dateFrom: query.dateFrom ? String(query.dateFrom).split("GMT")[0].trim() : null, dateTo: query.dateTo ? String(query.dateTo).split("GMT")[0].trim() : null }
    })
    setLoading(false)

    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel, query])

  useEffect(() => {
    getData()
  }, [getData])

  useEffect(() => {
    if (dateType) {
      if (dateType === 'today') {
        setQuery({ ...query, dateFrom: new Date(), dateTo: new Date() })
      } else if (dateType === 'yesterday') {
        setQuery({ ...query, dateFrom: subDays(new Date(), 1), dateTo: subDays(new Date(), 1) })
      } else if (dateType === 'thisweek') {
        let dayweek = (new Date()).getDay()
        setQuery({ ...query, dateFrom: subDays(new Date(), dayweek), dateTo: subDays(new Date(), dayweek - 6) })
      } else if (dateType === 'lastweek') {
        let dayweek = (new Date()).getDay()
        setQuery({ ...query, dateFrom: subDays(new Date(), dayweek + 7), dateTo: subDays(new Date(), dayweek + 1) })
      } else if (dateType === 'thismonth') {
        let now = new Date()
        let firstDayOfNextMonth: any = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        const lastDayOfMonth = new Date(firstDayOfNextMonth - 1);
        setQuery({ ...query, dateFrom: new Date(now.getFullYear(), now.getMonth(), 1), dateTo: lastDayOfMonth })
      } else if (dateType === 'lastmonth') {
        let now = new Date()
        const firstDayOfLastMonth: any = new Date(now.getFullYear(), now.getMonth() - 1, 1);  
        const firstDayOfCurrentMonth: any = new Date(now.getFullYear(), now.getMonth(), 1);  
        const lastDayOfLastMonth: any = new Date(firstDayOfCurrentMonth - 1);  
        setQuery({ ...query, dateFrom: firstDayOfLastMonth, dateTo: lastDayOfLastMonth })

      }
    }
  }, [dateType])

  const handleInputVal = (event: any) => {
    setQuery({
      ...query,
      [event.target.name]: event.target.value
    })
  }

  const resetHandle = async () => {
    setQuery({
      dateFrom: subMonths(new Date(), 1),
      dateTo: new Date(),
      processedstatus: 'all',
      transactionId: '',
      credit: NaN,
      debit: NaN
    })
    setDateType('')
  }

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`
    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

  const formatDate: any = (valueDate: any) => {
    var converted = new Date(valueDate)
    return converted
  }

  const columns: GridColDef[] = [
    {
      flex: 0.2,
      field: 'value_date',
      minWidth: 80,
      headerName: 'Value Date',
      renderCell: ({ row }: CellType) => (
        <Typography>{row.valueDate ? String(row.valueDate).toString()?.split('T')[0] : ''}</Typography>
        // <Typography>{row.valueDate ? formatDate(row.valueDate) : ''}</Typography>
      )
    },
    {
      flex: 0.3,
      field: 'transactionid',
      minWidth: 350,
      headerName: 'Transaction ID',
      renderCell: ({ row }: CellType) => (
        <Typography>{row.transactionId ? row.transactionId : ''}</Typography>
      )
    },
    {
      flex: 0.3,
      field: 'accountNumber',
      minWidth: 100,
      headerName: 'Account Number',
      renderCell: ({ row }: CellType) => (
        <Typography>{row.va_accountid?.accountNumber}</Typography>
      )
    },
    {
      flex: 0.3,
      field: 'accountName',
      minWidth: 350,
      headerName: 'Account Name',
      renderCell: ({ row }: CellType) => (
        <Typography>{row.va_accountid?.name}</Typography>
      )
    },
    {
      flex: 0.2,
      field: 'processedstatus',
      minWidth: 100,
      headerName: 'Status',
      renderCell: ({ row }: CellType) => (
        <Typography>{row.processedstatus == "" ? 'processing' : row.processedstatus}</Typography>
      )
    },
    {
      flex: 0.15,
      field: 'debit',
      minWidth: 80,
      headerName: 'Debit',
      renderCell: ({ row }: CellType) => (
        <Typography>{row.debit ? row.debit : 0}</Typography>
      )
    },
    {
      flex: 0.15,
      field: 'credit',
      minWidth: 80,
      headerName: 'Credit',
      renderCell: ({ row }: CellType) => (
        <Typography>{row.credit ? row.credit : 0}</Typography>
      )
    },
  ]

  return (
    <>
      <Card sx={{ mt: 5 }}>
        <CardHeader title='Transactions' />
        <CardContent>
          <Grid container display={'flex'} flexDirection={'row'} justifyContent={'space-between'} mb={5}>
            <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
              <Button variant={`${dateType == 'today' ? 'contained' : 'outlined'}`} fullWidth color='success' onClick={() => setDateType('today')}>
                Today
              </Button>
            </Grid>
            <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
              <Button variant={`${dateType == 'yesterday' ? 'contained' : 'outlined'}`} fullWidth color='success' onClick={() => setDateType('yesterday')}>
                Yesterday
              </Button>
            </Grid>
            <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
              <Button variant={`${dateType == 'thisweek' ? 'contained' : 'outlined'}`} fullWidth color='success' onClick={() => setDateType('thisweek')}>
                This Week
              </Button>
            </Grid>
            <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
              <Button variant={`${dateType == 'lastweek' ? 'contained' : 'outlined'}`} fullWidth color='success' onClick={() => setDateType('lastweek')}>
                Last Week
              </Button>
            </Grid>
            <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
              <Button variant={`${dateType == 'thismonth' ? 'contained' : 'outlined'}`} fullWidth color='success' onClick={() => setDateType('thismonth')}>
                This Month
              </Button>
            </Grid>
            <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
              <Button variant={`${dateType == 'lastmonth' ? 'contained' : 'outlined'}`} fullWidth color='success' onClick={() => setDateType('lastmonth')}>
                Last Month
              </Button>
            </Grid>
          </Grid>
          <Grid spacing={3} container >
            <Grid xs={12} lg={4} sm={6} md={4} item>
              <CustomTextField
                onChange={handleInputVal}
                value={query.transactionId}
                fullWidth
                name='transactionId'
                label='Transaction ID'
                placeholder='Transaction ID'
              />
            </Grid>
            <Grid xs={12} lg={4} sm={6} md={4} item>
              <CustomTextField
                type='number'
                onChange={handleInputVal}
                value={query.credit}
                fullWidth
                name='credit'
                label='Credit'
                placeholder='Credit Amount'
              />
            </Grid>
            <Grid xs={12} lg={4} sm={6} md={4} item>
              <CustomTextField
                type='number'
                onChange={handleInputVal}
                value={query.debit}
                fullWidth
                name='debit'
                label='Debit'
                placeholder='Debit Amount'
              />
            </Grid>
            <Grid xs={12} lg={4} sm={6} md={4} item>
              <DatePickerWrapper sx={{ width: '100%' }}>
                <DatePicker
                  selectsRange
                  id='date-range-picker'
                  startDate={query.dateFrom}
                  endDate={query.dateTo}
                  onChange={(dates: any) => {
                    const [start, end] = dates
                    setQuery({ ...query, dateFrom: start, dateTo: end })
                  }}
                  shouldCloseOnSelect={false}
                  popperPlacement={'bottom-start'}
                  customInput={
                    <CustomInput label='Date Range' start={query.dateFrom as Date | number} end={query.dateTo as Date | number} />
                  }
                />
              </DatePickerWrapper>
            </Grid>
            <Grid xs={12} lg={4} sm={6} md={4} item>
              <CustomTextField fullWidth select label='Status' defaultValue="all" id='custom-select'>
                <MenuItem onClick={() => setQuery({ ...query, processedstatus: 'all' })} value="all">All</MenuItem>
                {paymentStatusOptions.map((item: string, index: number) => (
                  <MenuItem onClick={() => setQuery({ ...query, processedstatus: item })} value={item} key={index} sx={{ textTransform: 'capitalize' }}>{item}</MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid xs={12} lg={4} sm={6} md={4} item display='flex' alignItems='end'>
              <Button variant='outlined' color='success' onClick={resetHandle}>
                Clear
              </Button>
            </Grid>
          </Grid>
          <DataGrid
            sx={{ mt: 10 }}
            autoHeight
            hideFooter={true}
            columns={columns}
            disableRowSelectionOnClick
            hideFooterPagination={true}
            rows={data.data.map((row: any, index) => ({ ...row, id: row._id }))}
          />
          <Box display={"flex"} sx={{ padding: "0.5rem" }} >
            <Stack display={"flex"}>
              <CustomTextField
                select
                value={paginationModel.pageSize}
                sx={{ display: "flex" }}
                onChange={(e) => { setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value), page: 0 }) }}
              >
                {pageSizeOptions && pageSizeOptions.map((item: any, i) => (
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
        </CardContent>
      </Card>
    </>
  )
}

export default TransactionTab
