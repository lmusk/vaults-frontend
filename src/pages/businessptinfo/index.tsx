// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Third Party Imports
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'

import { export_statement_clientLedger_commission, get_alltypeoftrx, get_statement_clientLedger_commission, get_vaults_va_all } from 'src/_api'
import { apidomain, isSuperAdmin } from 'src/configs'
import { Dialog, DialogActions, DialogContent, List, ListItem, ListItemText, Tab, Tabs } from '@mui/material'
import { CommissionInfoType } from 'src/types/apps/BpayInfoTypes'
import { useAuth, useLoading } from 'src/hooks/useAuth'

// ** Third Party Imports
import 'react-datepicker/dist/react-datepicker.css'
import { Stack } from '@mui/system'
import { subMonths } from 'date-fns'
import { useTheme } from '@mui/material/styles'
import format from 'date-fns/format'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import CustomChip from 'src/@core/components/mui/chip'
import toast from 'react-hot-toast'
import dayjs from 'dayjs'
import { userInfo } from 'os'

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

interface PickerProps {
  label?: string
  end: Date
  start: Date
}

interface CellType {
  row: CommissionInfoType
}

const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const BpayInfoComponent = () => {
  // ** State
  const theme = useTheme()
  const { user } = useAuth()
  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`
    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

  //**export pdf and exel */
  const [exportOpen, setExportOpen] = useState<boolean>(false)
  const [va_accountid, setVa_accountid] = useState<any>(null)
  const [bankAccounts, setBankAccounts] = useState<any[]>([])

  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [query, setQuery] = useState<any>({
    dateFrom: subMonths(new Date(), 1),
    dateTo: new Date(),
    typeof_transaction: "",
    accountNumber: '',
    name: "",
    transactionId: '',
    percentage_fee: '',
    fixed_fee: '',
    total_fee: '',
  })

  const resetHandle = async () => {
    setQuery({
      dateFrom: subMonths(new Date(), 1),
      dateTo: new Date(),
      typeof_transaction: "",
      accountNumber: '',
      name: "",
      transactionId: '',
      percentage_fee: '',
      fixed_fee: '',
      total_fee: '',
    }),
      setIsMonthSelected(-1);
  }

  const handleMenuItemClick = async (type: string) => {
    setLoading(true)
    let timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const rdata = await export_statement_clientLedger_commission(va_accountid.id, query.dateFrom, query.dateTo, timezone, type)
    setLoading(false)
    if (!rdata.data) {
      toast.error('No data to export');
      return
    }
    setExportOpen(false)
    if (rdata.status) {
      let a = window.document.createElement('a')
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      a.href = `${apidomain}/${rdata.data}`
      let e: any = window.document.createEvent('MouseEvents')
      e.initMouseEvent('click', true, true)
      a.dispatchEvent(e)
    }
  }

  const handleChange = (event?: ChangeEvent<unknown>, value?: number) => {
    if ((value as number) - 1 >= 0) {
      setPaginationModel(prev => {
        return {
          ...prev,
          page: (value as number) - 1
        }
      })
    }
  }
  const [typeofTrxs, setTypeofTrxs] = useState<any[]>([])

  // *tab
  const [tabIndex, setTabIndex] = useState<number>(0)
  const [isMonthSelected, setIsMonthSelected] = useState<number>(-1)
  const a11yProps = (index: number) => {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  const defaultColumns: GridColDef[] = [
    {
      flex: 0.15,
      field: 'date',
      minWidth: 150,
      headerName: 'Date',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: theme.palette.primary.main }}>{dayjs(row.master_id?.date).format('YYYY-MM-DD')}</Typography>)
    },
    {
      flex: 0.25,
      field: 'accountNumber',
      minWidth: 200,
      headerName: 'Account Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{row.va_accountid?.accountNumber}</Typography>
    },
    {
      flex: 0.25,
      field: 'accountName',
      minWidth: 350,
      headerName: 'Account Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{row.va_accountid?.name}</Typography>
    },
    {
      flex: 0.15,
      field: 'commissionAmount',
      minWidth: 230,
      headerName: 'Commissionable Amount',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{Number(row.master_id?.credit) == 0 ? (row.master_id?.debit).toFixed(2) : (row.master_id?.credit).toFixed(2)}</Typography>
    },
    {
      flex: 0.15,
      field: 'billine fee',
      minWidth: 180,
      headerName: 'Billing % Fee USD',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{row.feetype && row.feetype.split('-')[0].trim().match(/[\d.]+/)[0]}</Typography>
    },
    {
      flex: 0.15,
      field: 'billing fixedFee',
      minWidth: 200,
      headerName: 'Billing Fixed Fee USD',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{row.fixed_fee}</Typography>
    },
    {
      flex: 0.15,
      field: 'percentageFee',
      minWidth: 180,
      headerName: 'Commission % USD',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{Number(row.percentage_fee).toFixed(2)}</Typography>
    },
    {
      flex: 0.15,
      field: 'fixedFee',
      minWidth: 200,
      headerName: 'Commission Fixed USD',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{row.fixed_fee}</Typography>
    },
    {
      flex: 0.15,
      field: 'totalFee',
      minWidth: 180,
      headerName: 'Total Fee',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{Number(row.total_fee).toFixed(2)}</Typography>
    },
    {
      flex: 0.15,
      field: 'transactionType',
      minWidth: 250,
      headerName: 'Transaction Type',
      renderCell: ({ row }: CellType) => <CustomChip rounded skin='light' size='small' label={row.typeof_transactionid?.typeoftransaction} color='info' />
    },
    {
      flex: 0.15,
      field: 'TransactionID',
      minWidth: 350,
      headerName: 'Transaction ID',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: theme.palette.primary.main }}>{row.master_id?.transactionId}</Typography>
    },
  ]

  const columns: GridColDef[] = [
    // {
    //   flex: 0.15,
    //   minWidth: 150,
    //   sortable: false,
    //   field: 'actions',
    //   headerName: 'Actions',
    //   renderCell: ({ row }: CellType) => (
    //     <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //       <IconButton onClick={() => handleEditPermission(row)}>
    //         <Icon icon='tabler:edit' />
    //       </IconButton>
    //     </Box>
    //   )
    // },
    ...defaultColumns
  ]

  const handleInputVal = (event: any) => {
    setQuery({
      ...query,
      [event.target.name]: event.target.value
    })
  }

  const getdata_pageload = useCallback(async () => {
    if (!query.dateFrom || !query.dateTo) return
    setLoading(true)
    const rdata = await get_statement_clientLedger_commission({ pagination: paginationModel, query: { ...query, typeof_transaction: query.typeof_transaction?._id } })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel, query])

  useEffect(() => {
    getdata_pageload()
  }, [getdata_pageload])

  useEffect(() => {
    get_vaults_va_all().then(cdata => {
      if (cdata.status) {
        setBankAccounts(cdata.data)
        if (cdata.data && cdata.data.length) {
          setVa_accountid(cdata.data[0])
        }
      }
    })
    get_alltypeoftrx().then(cdata => {
      if (cdata.status) {
        setTypeofTrxs(cdata.data)
      }
    })
  }, [])

  const CustomTabPanel = (props: TabPanelProps) => {
    const { children, value, index, ...other } = props;
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }

  const getMonthStartAndEndDate = (year: number, month: number) => {
    const monthIndex = month;
    const startDate = new Date(year, monthIndex, 1);
    const endDate = new Date(year, monthIndex + 1, 0);
    return { startDate, endDate };
  }

  const handleChangeMonth = async (monthIdx: number) => {
    setIsMonthSelected(monthIdx);
    let { startDate, endDate } = await getMonthStartAndEndDate(new Date().getFullYear(), monthIdx);
    setQuery({ ...query, dateFrom: startDate, dateTo: endDate })
  }

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                VAT / Tax Invoice
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid container padding={3} justifyContent={'space-between'}>
              <Grid sx={{ p: 5, pb: 0 }} container spacing={1}>
                <Grid item xs={12}>
                  <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Invoices" {...a11yProps(0)} />
                  </Tabs>
                  <CustomTabPanel value={tabIndex} index={0}>
                    <Stack direction='row' flexWrap='wrap'>
                      <Grid xs={12} sm={9} md={9} item mb={2}>
                        {shortMonths.map((month, index) => (
                          <Button onClick={() => handleChangeMonth(index)} key={index} variant="outlined" sx={{ p: 2, pl: 3, pr: 3, m: 1, borderRadius: theme.shape.borderRadius * .5, bgcolor: index == isMonthSelected ? 'primary.main' : '', color: index == isMonthSelected ? 'white' : '' }}>
                            {month}
                          </Button>
                        ))}
                      </Grid>
                      <Grid xs={12} sm={3} md={3} item>
                        <DatePickerWrapper>
                          <DatePicker
                            selectsRange
                            id='date-range-picker'
                            startDate={query.dateFrom}
                            endDate={query.dateTo}
                            onChange={(dates: any) => {
                              const [start, end] = dates
                              setIsMonthSelected(-1)
                              setQuery({ ...query, dateFrom: start, dateTo: end })
                            }}
                            shouldCloseOnSelect={false}
                            popperPlacement={'bottom-start'}
                            customInput={<CustomInput start={query.dateFrom as Date} end={query.dateTo as Date} />}
                          />
                        </DatePickerWrapper>
                      </Grid>
                    </Stack>
                  </CustomTabPanel>
                </Grid>
              </Grid>
              <Grid sx={{ p: 5, pb: 0 }} container spacing={3}>
                <Grid md={3} sm={6} xs={12} item>
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 2 }}
                    options={typeofTrxs}
                    value={query.typeof_transaction}
                    isOptionEqualToValue={(option, value) => option._id === value._id}
                    onChange={(e, data) => {
                      handleInputVal({ target: { name: 'typeof_transaction', value: data } })
                    }}
                    ListboxComponent={List}
                    getOptionLabel={option => option.label || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        placeholder='Type Of Transaction'
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option._id} key={option._id}>
                        <ListItemText primary={`${option.label}`} />
                      </ListItem>
                    )}
                  />
                </Grid>
                <Grid md={3} sm={6} xs={12} item>
                  <CustomTextField
                    sx={{ mb: 2 }}
                    onChange={handleInputVal}
                    value={query.accountNumber}
                    fullWidth
                    inputProps={{ min: 1 }}
                    type='number'
                    name='accountNumber'
                    placeholder='Account Number'
                  />
                </Grid>
                <Grid md={3} sm={6} xs={12} item>
                  <CustomTextField
                    onChange={handleInputVal}
                    value={query.name}
                    fullWidth
                    sx={{ mb: 2 }}
                    name='name'
                    placeholder='Account Name'
                  />
                </Grid>
                <Grid md={3} sm={6} xs={12} item>
                  <CustomTextField
                    onChange={handleInputVal}
                    value={query.transactionId}
                    fullWidth
                    sx={{ mb: 2 }}
                    name='transactionId'
                    placeholder='Transaction ID'
                  />
                </Grid>
                <Grid md={3} sm={6} xs={12} item>
                  <CustomTextField
                    sx={{ mb: 2 }}
                    onChange={handleInputVal}
                    value={query.percentage_fee}
                    fullWidth
                    inputProps={{ min: 0 }}
                    type='number'
                    name='percentage_fee'
                    placeholder='Percentage Fee'
                  />
                </Grid>
                <Grid md={3} sm={6} xs={12} item>
                  <CustomTextField
                    onChange={handleInputVal}
                    value={query.fixed_fee}
                    fullWidth
                    sx={{ mb: 2 }}
                    inputProps={{ min: 0 }}
                    type='number'
                    name='fixed_fee'
                    placeholder='Fixed Fee'
                  />
                </Grid>
                <Grid md={3} sm={6} xs={12} item>
                  <CustomTextField
                    onChange={handleInputVal}
                    value={query.total_fee}
                    fullWidth
                    sx={{ mb: 2 }}
                    inputProps={{ min: 0 }}
                    type='number'
                    name='total_fee'
                    placeholder='Total Fee'
                  />
                </Grid>
                <Box
                  sx={{
                    p: 3,
                    pr: 0,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    gap: 3
                  }}
                >
                  <Stack direction='row' gap={2}>
                    <Button variant='outlined'>
                      Search
                    </Button>
                    <Button variant='outlined' onClick={resetHandle}>
                      Clear
                    </Button>
                  </Stack>
                  <Button variant='contained' onClick={() => setExportOpen(true)}>EXPORT</Button>
                </Box>
              </Grid>
            </Grid>
            <DataGrid
              autoHeight
              rows={data.data.map((row: any, index: number) => ({ ...row, id: index, ...(row.BpayInfo?.[0] ?? {}) }))}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box sx={{ pb: 3 }}>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>
      <Dialog
        open={exportOpen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        maxWidth='sm'
        fullWidth
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            setExportOpen(false)
          }
        }}
      >
        <DialogContent>
          <Box
            sx={{
              mt: 0,
              mx: 'auto',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              minHeight: 100,
              justifyContent: "center"
            }}
          >
            <Grid container gap={1} justifyContent='center'>
              <Grid md={10} xs={12} sm={10} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  options={bankAccounts}
                  value={va_accountid}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(e, data) => {
                    setVa_accountid(data)
                    // handleInputVal({ target: { name: 'va_accountid', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={(option: any) => `${option.name} ${option.accountNumber}` || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='Account Name/ Number'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.id} key={option.id}>
                      <ListItemText primary={`${option.name} ${option.accountNumber}`} />
                    </ListItem>
                  )}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button variant='contained' onClick={() => handleMenuItemClick('PDF')} disabled={!va_accountid}>
            Export(PDF)
          </Button>
          <Button variant='outlined' onClick={() => handleMenuItemClick('Excel')} disabled={!va_accountid}>
            Export(Excel)
          </Button>
          <Button color='error' onClick={() => setExportOpen(false)}>
            Close
          </Button>

        </DialogActions>
      </Dialog >
    </>
  )
}

export default BpayInfoComponent
