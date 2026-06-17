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
import { useTheme } from '@mui/material/styles'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'
import ChartjsLineChart from 'src/views/pages/charts/ChartjsLineChart'
import 'chart.js/auto'



import {
  allget_permission,
  getAvailableDownload,
  export_customer,
  get_org_users,
  get_vaults_va,
  get_vaults_va_report,
  export_vaults_va,
  export_vaults_va_report,
} from 'src/_api'
import { apidomain, customer_detail_export, customerPermisionId, GroupType, isSuperAdmin, ObjectGroupType, statusOptions } from 'src/configs'
import {
  ButtonGroup,
  ClickAwayListener,
  FormControlLabel,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Switch,
} from '@mui/material'
import { UserRowType } from 'src/types/apps/userTypes'
import { ThemeColor } from 'src/@core/layouts/types'
import CustomChip from 'src/@core/components/mui/chip'
import { useAuth, useLoading } from 'src/hooks/useAuth'

// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
// ** Country Information
import { Country, State, City } from 'country-state-city'
import { VAccountColumnType_va, VAccountColumnType_va_Report } from 'src/_api/vaults_va/type'
import { object } from 'yup'
interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}

interface UserData {
  selected_client?: string
  username: string
  email: string
  password?: string
  firstname: string
  lastname: string
  middlename?: string
  dateofbirth: Date
  gender?: string
  address1: string
  address2: string
  door_building_num: string
  postal_code: string
  country_code: string
  country_state_name: string
  city_name: string
  // nationality_code: string
  mobilenumber: string
  status: string
  positiontaking: number
  permissionId: string
  commission: number
  customerType: string
  groupType: string
  bankAccount: string
}

interface roleItemProps {
  label: string
  value: string
}

interface QueryType {
  name: string
  VATYPE: string
  accountNumber: string
  // lastname: string
  // status: string
  // // gender: string,
  // email: string
  // mobilenumber: string
  // createdAtFrom: DateType
  // createdAtTo: DateType
  // customerPermisionId?: string[]
}

interface CellType {
  row: VAccountColumnType_va_Report
}

interface UserStatusType {
  [key: string]: ThemeColor
}

const userStausObj: UserStatusType = {
  allow: 'success',
  pending: 'info',
  block: 'error',
  ipblock: 'warning',
  ipsuspense: 'warning'
}

const CustomerReport = () => {
  // ** State
  const { setLoading } = useLoading()
  const theme = useTheme()
  const whiteColor = '#fff'
  const yellowColor = '#ffe802'
  const primaryColor = '#836af9'
  const areaChartBlue = '#2c9aff'
  const barChartYellow = '#ffcf5c'
  const polarChartGrey = '#4f5d70'
  const polarChartInfo = '#299aff'
  const lineChartYellow = '#d4e157'
  const polarChartGreen = '#28dac6'
  const lineChartPrimary = '#8479F2'
  const lineChartWarning = '#ff9800'
  const horizontalBarInfo = '#26c6da'
  const polarChartWarning = '#ff8131'
  const scatterChartGreen = '#28c76f'
  const warningColorShade = '#ffbd1f'
  const areaChartBlueLight = '#84d0ff'
  const areaChartGreyLight = '#edf1f4'
  const scatterChartWarning = '#ff9f43'
  const borderColor = theme.palette.divider
  const labelColor = theme.palette.text.disabled
  const legendColor = theme.palette.text.secondary

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [showPassword, setShowPassword] = useState<boolean>(false)

  const [permissions, setPermissions] = useState([])
  const [groupList, setGroupList] = useState([])
  const [orgUserList, setOrgUserList] = useState([])
  // const [vaccountList, setVAccountList] = useState<any>([])

  const [useritem, setItem] = useState<UserRowType>({
    selected_client: '',
    username: '',
    email: '',
    password: '',
    firstname: '',
    lastname: '',
    middlename: '',
    dateofbirth: new Date(),
    gender: '',
    address1: '',
    address2: '',
    door_building_num: '',
    postal_code: '',
    country_code: '',
    country_state_name: '',
    city_name: '',
    mobilenumber: '',
    status: '',
    positiontaking: 0,
    joinDevice: '',
    permissionId: {},
    commission: 0,
    customerType: '',
    groupType: '',
    bankAccount: {},
    id: 0,
    _id: '',
    twostep: false,
    isChecker: false,
  })

  //search querys
  const [query, setQuery] = useState<QueryType>({
    name: "",
    VATYPE: "",
    accountNumber: "",
  })

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    if (!props.start)
      return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} placeholder='Created At' />
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`

    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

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
  const handleInputVal = (event: any) => setQuery({ ...query, [event.target.name]: event.target.value })
  // ** State
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const [accountNumbers, setAccountNumbers] = useState<any>([])
  const [ vaccountBalanceQuarterly,setVAccountBalanceQuarterly] = useState<any>({})

  const handleDateRangeChange = (dates: any) => {
    const [start, end] = dates

    // setQuery({ ...query, createdAtFrom: start, createdAtTo: end })
  }
  const options = ['Excel', 'Pdf']

  // ** States
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)

  // ** Ref
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_vaults_va_report(options[index])
    setLoading(false)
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

  const resetSearch = async () => {
    // setLoading(true)
    // setQuery({
    //   username: '',
    //   id: '',
    //   firstname: '',
    //   lastname: '',
    //   status: '',
    //   email: '',
    //   mobilenumber: '',
    //   createdAtFrom: null,
    //   createdAtTo: null,
    //   customerPermisionId: [customerPermisionId]
    // })
    // const rdata = await get_users({ pagenation: paginationModel })
    // setLoading(false)
    // if (rdata.status) {
    //   setData(rdata.data)
    // }
  }

  const handleToggle = () => {
    setExportOpen(prevOpen => !prevOpen)
  }

  const getuserData = useCallback(async () => {
    setLoading(true)
    const rdata = await get_vaults_va_report({ pagination: paginationModel, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
    let accountNumbers: any = []
    let vaBalanceQuarterly: any = {
      q12024: [],
      q22024: [],
      q32024: [],
      q42024: [],
      q12025: [],
      q22025: [],
      q32025: [],
      q42025: [],
    }
    rdata.data.data.map((data: any) => {
      accountNumbers.push(data.accountNumber)
      vaBalanceQuarterly.q12024.push(Number(data.Q12024))
      vaBalanceQuarterly.q22024.push(Number(data.Q22024))
      vaBalanceQuarterly.q32024.push(Number(data.Q32024))
      vaBalanceQuarterly.q42024.push(Number(data.Q42024))
      vaBalanceQuarterly.q12025.push(Number(data.Q12025))
      vaBalanceQuarterly.q22025.push(Number(data.Q22025))
      vaBalanceQuarterly.q32025.push(Number(data.Q32025))
      vaBalanceQuarterly.q42025.push(Number(data.Q42025))
    })
    setAccountNumbers(accountNumbers)
    setVAccountBalanceQuarterly(vaBalanceQuarterly)
  }, [paginationModel, query])

  useEffect(() => {
    getuserData()
  }, [getuserData])

  const init = useCallback(async () => {
    const rdata = await allget_permission()
    if (rdata.status) {
      setPermissions(rdata.data)
    }
    const orgdata = await get_org_users()
    if (orgdata.status) {
      setOrgUserList(orgdata.data)
    }
    const rdata_ = await getAvailableDownload(customer_detail_export)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }
  }, [])

  useEffect(() => {
    init()
  }, [init])

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 100,
      sortable: false,
      field: 'Status',
      headerName: 'Status',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <FormControlLabel label='' control={<Switch checked={row.status} />} />
        </Box>
      )
    },
    {
      flex: 0.2,
      field: 'accountNumber',
      minWidth: 180,
      headerName: 'Account Number',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: 'text.secondary' }}>{row.accountNumber}</Typography>)
    },
    {
      flex: 0.25,
      field: 'name',
      minWidth: 300,
      headerName: 'Account Name',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.name}</Typography>
      )
    },
    {
      flex: 0.2,
      field: 'orgid',
      minWidth: 100,
      headerName: 'org Id',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.org_userid?.id}</Typography>
    },
    {
      flex: 0.2,
      field: 'orgusername',
      minWidth: 280,
      headerName: 'org name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.org_userid.username}</Typography>
    },
    {
      flex: 0.2,
      field: 'TYPE',
      minWidth: 80,
      headerName: 'type',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.VATYPE}</Typography>
    },
    {
      flex: 0.2,
      field: 'vaprovider',
      minWidth: 200,
      headerName: 'VA Provider',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bankpd_id?.bank_name}</Typography>
    },
    {
      flex: 0.2,
      field: 'q12024',
      minWidth: 100,
      headerName: 'Q1(2024)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q12024 ? Number(row.Q12024).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'q22024',
      minWidth: 100,
      headerName: 'Q2(2024)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q22024 ? Number(row.Q22024).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'q32024',
      minWidth: 100,
      headerName: 'Q3(2024)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q32024 ? Number(row.Q32024).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'q42024',
      minWidth: 100,
      headerName: 'Q4(2024)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q42024 ? Number(row.Q42024).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'q12025',
      minWidth: 100,
      headerName: 'Q1(2025)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q12025 ? Number(row.Q12025).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'q22025',
      minWidth: 100,
      headerName: 'Q2(2025)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q22025 ? Number(row.Q22025).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'q32025',
      minWidth: 100,
      headerName: 'Q3(2025)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q32025 ? Number(row.Q32025).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'q42025',
      minWidth: 100,
      headerName: 'Q4(2025)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.Q42025 ? Number(row.Q42025).toFixed(2) : '0.00'}</Typography>
    },
    {
      flex: 0.2,
      field: 'vaBalance',
      minWidth: 200,
      headerName: 'VA Balance',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.vaBalance ? Number(row.vaBalance).toFixed(2) : '0'}</Typography>
    },
  ]

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Customer Reports
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            {/* <Grid sx={{ p: 5 }} container spacing={6}>
              <Grid md={3} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker'
                    selected={query.createdAtFrom}
                    startDate={query.createdAtFrom}
                    endDate={query.createdAtTo}
                    onChange={handleDateRangeChange}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={
                      <CustomInput
                        start={query.createdAtFrom as Date | number}
                        end={query.createdAtTo as Date | number}
                      />
                    }
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.username}
                  fullWidth
                  name='username'
                  placeholder='Enter user name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.id}
                  fullWidth
                  name='id'
                  placeholder='Customer Id'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.firstname}
                  fullWidth
                  name='firstname'
                  placeholder='Enter Fist name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.lastname}
                  fullWidth
                  name='lastname'
                  placeholder='Enter Last name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.status}
                  fullWidth
                  name='status'
                  placeholder='Enter Address name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.email}
                  fullWidth
                  name='email'
                  placeholder='Enter Email'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.mobilenumber}
                  fullWidth
                  name='mobilenumber'
                  placeholder='Enter Mobile Number'
                />
              </Grid>
            </Grid> */}
            <Box display='flex' justifyContent='space-between' alignItems='center' p={5} pb={3}>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'start'
                }}
              >
                <Button sx={{ mb: 2, float: 'left', ml: 4 }} variant='outlined' onClick={() => init()}>
                  Search
                </Button>
                <Button
                  sx={{ mb: 2, float: 'left', mr: 'auto', ml: 4 }}
                  variant='outlined'
                  onClick={() => resetSearch()}
                >
                  Clear
                </Button>
              </Box>
              {isexportavailable ? (
                <ButtonGroup variant='contained' ref={anchorRef} aria-label='split button'>
                  <Button onClick={handleToggle}>{'EXPORT'}</Button>
                  <Button
                    sx={{ px: '0' }}
                    aria-haspopup='menu'
                    onClick={handleToggle}
                    aria-label='select merge strategy'
                    aria-expanded={exportopen ? 'true' : undefined}
                    aria-controls={exportopen ? 'split-button-menu1' : undefined}
                  >
                    <Icon icon='tabler:chevron-down' />
                  </Button>
                </ButtonGroup>
              ) : null}
              <Popper
                style={{ zIndex: 100 }}
                open={exportopen}
                anchorEl={anchorRef.current}
                role={undefined}
                transition
                disablePortal
              >
                {({ TransitionProps, placement }) => (
                  <Grow
                    {...TransitionProps}
                    style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
                  >
                    <Paper>
                      <ClickAwayListener onClickAway={handleToggle}>
                        <MenuList id='split-button-menu1'>
                          {options.map((option, index) => (
                            <MenuItem
                              key={option}
                              selected={index === selectedIndex}
                              onClick={event => handleMenuItemClick(event, index)}
                            >
                              {option}
                            </MenuItem>
                          ))}
                        </MenuList>
                      </ClickAwayListener>
                    </Paper>
                  </Grow>
                )}
              </Popper>
            </Box>
            <DataGrid
              getRowId={row => row._id}
              autoHeight
              rows={data.data}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box pb={4}>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <ChartjsLineChart
            white={whiteColor}
            yellow={yellowColor}
            blue={areaChartBlue}
            labelColor={labelColor}
            success={lineChartYellow}
            borderColor={borderColor}
            legendColor={legendColor}
            primary={lineChartPrimary}
            warning={lineChartWarning}
            warning1={scatterChartWarning}
            accountNumbers={accountNumbers}
            vaccountBalanceQuarterly={vaccountBalanceQuarterly}
          />
        </Grid>
      </Grid>
    </>
  )
}

export default CustomerReport
