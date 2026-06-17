// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react'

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
import Pagination from '@mui/material/Pagination'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import {
  allget_permission,
  changeCheckerStatus,
  clear_twostep,
  create_user,
  delete_user,
  enable_twostep,
  export_customer,
  get_users,
  getAllVaccount,
  getAvailableDownload,
  update_user
} from 'src/_api'
import { admin_manage_export, apidomain, GroupType, isSuperAdmin, ObjectGroupType, statusOptions } from 'src/configs'
import toast from 'react-hot-toast'
import {
  ButtonGroup,
  ClickAwayListener,
  DialogActions,
  DialogContentText,
  FormControlLabel,
  Grow,
  InputAdornment,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Switch,
  Tooltip
} from '@mui/material'
import { UserRowType, createUserParams, updateUserParams } from 'src/types/apps/userTypes'
import { ThemeColor } from 'src/@core/layouts/types'
import CustomChip from 'src/@core/components/mui/chip'
import RepasswordComponent from './resetpasword'
import RepasswordExpireDateComponent from './resetpasexpdate'
import { useAuth, useLoading } from 'src/hooks/useAuth'

// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
// ** Country Information
import { Country, State, City } from 'country-state-city'
import CustomPhoneTextField from 'src/@core/components/mui/phonetext-field'
interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}

interface UserData {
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
  username: string
  id: string
  firstname: string
  lastname: string
  status: string
  // gender: string,
  email: string
  mobilenumber: string
  createdAtFrom: DateType
  createdAtTo: DateType
}

const schema = yup.object().shape({
  username: yup.string().required(),
  email: yup.string().email().required(),
  password: yup.string().optional(),
  firstname: yup.string().required(),
  lastname: yup.string().required(),
  mobilenumber: yup.string().required(),
  status: yup.string().required(),
  positiontaking: yup.number().required(),
  permissionId: yup.string().required(),
  middlename: yup.string().optional(),
  gender: yup.string().optional(),
  address1: yup.string().required(),
  address2: yup.string().required(),
  door_building_num: yup.string().required(),
  postal_code: yup.string().required(),
  country_code: yup.string().required(),
  country_state_name: yup.string().required(),
  city_name: yup.string().optional(),
  // nationality_code: yup.string().required(),
  commission: yup.number().required()
})

const defaultValues = {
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
  // nationality_code: '',
  mobilenumber: '',
  status: '',
  positiontaking: 0,
  permissionId: '',
  commission: 0,
  customerType: '',
  bankAccount: '',
  groupType: ''
}

interface CellType {
  row: UserRowType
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



const UserManage = () => {
  // ** State

  const { setLoading } = useLoading()
  const { user } = useAuth()
  const defaultColumns: GridColDef[] = [
    {
      flex: 0.15,
      field: 'id',
      minWidth: 100,
      headerName: 'id',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.id)}</Typography>
    },
    {
      flex: 0.25,
      field: 'username',
      minWidth: 130,
      headerName: 'Username',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.username}</Typography>
    },
    {
      flex: 0.25,
      field: 'email',
      minWidth: 200,
      headerName: 'email',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.email}</Typography>
    },
    {
      flex: 0.25,
      field: 'mobilenumber',
      minWidth: 150,
      headerName: 'mobilenumber',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.mobilenumber}</Typography>
    },
    {
      flex: 0.25,
      field: 'firstname',
      minWidth: 130,
      headerName: 'firstname',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.firstname}</Typography>
    },
    {
      flex: 0.25,
      field: 'lastname',
      minWidth: 130,
      headerName: 'lastname',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.lastname}</Typography>
    },
    {
      flex: 0.25,
      field: 'middlename',
      minWidth: 200,
      headerName: 'Middle Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.middlename}</Typography>
    },
    {
      flex: 0.25,
      field: 'dateofbirth',
      minWidth: 200,
      headerName: 'Date Of Birth',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.dateofbirth?.toString().split('T')[0]}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'gender',
      minWidth: 200,
      headerName: 'Gender',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.gender}</Typography>
    },
    {
      flex: 0.25,
      field: 'address1',
      minWidth: 200,
      headerName: 'Address Line1',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.address1}</Typography>
    },
    {
      flex: 0.25,
      field: 'address2',
      minWidth: 200,
      headerName: 'Address Line1',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.address2}</Typography>
    },
    {
      flex: 0.25,
      field: 'door_building_num',
      minWidth: 200,
      headerName: 'Door Or Building Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.door_building_num}</Typography>
    },
    {
      flex: 0.25,
      field: 'postal_code',
      minWidth: 200,
      headerName: 'Postal Code (ZIP)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.postal_code}</Typography>
    },
    {
      flex: 0.25,
      field: 'country_code',
      minWidth: 200,
      headerName: 'Select A Country',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{Country.getCountryByCode(row.country_code)?.name}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'country_state_name',
      minWidth: 200,
      headerName: 'Country State Name',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{State.getStateByCode(row.country_state_name)?.name}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'city_name',
      minWidth: 200,
      headerName: 'City Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.city_name}</Typography>
    },
    // {
    //   flex: 0.25,
    //   field: 'nationality_code',
    //   minWidth: 200,
    //   headerName: 'Select A Nationality Country',
    //   renderCell: ({ row }: CellType) => (
    //     <Typography sx={{ color: 'text.secondary' }}>{Country.getCountryByCode(row.nationality_code)?.name}</Typography>
    //   )
    // },
    {
      flex: 0.25,
      field: 'createdby',
      minWidth: 200,
      headerName: 'createdby',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.createdby}</Typography>
    },
    {
      flex: 0.25,
      field: 'role',
      minWidth: 200,
      headerName: 'Role',
      renderCell: ({ row }: CellType) => {
        return (
          <CustomChip
            rounded
            skin='light'
            size='small'
            label={row.permissionId && row.permissionId.title}
            color={'info'}
            sx={{ textTransform: 'capitalize' }}
          />
        )
      }
    },
    {
      flex: 0.25,
      field: 'status',
      minWidth: 100,
      headerName: 'status',
      renderCell: ({ row }: CellType) => {
        return (
          <CustomChip
            rounded
            skin='light'
            size='small'
            label={row.status}
            color={userStausObj[row.status]}
            sx={{ textTransform: 'capitalize' }}
          />
        )
      }
    },
    {
      flex: 0.25,
      field: 'commission',
      minWidth: 130,
      headerName: 'commission',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.commission} %</Typography>
    },
    {
      flex: 0.25,
      field: 'customerType',
      minWidth: 200,
      headerName: 'customer Type',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.customerType}</Typography>
    },
    {
      flex: 0.25,
      field: 'groupType',
      minWidth: 200,
      headerName: 'Group Type',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.groupType}</Typography>
    },
    // {
    //   flex: 0.25,
    //   field: 'bankAccount',
    //   minWidth: 250,
    //   headerName: 'bank account',
    //   renderCell: ({ row }: CellType) => (
    //     <Typography sx={{ color: 'text.secondary' }}>{row?.bankAccount?.accountNumber}</Typography>
    //   )
    // },
    {
      flex: 0.25,
      field: 'createdAt',
      minWidth: 250,
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.createdAt?.split('.')[0]}</Typography>
      )
    }
  ]
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [showPassword, setShowPassword] = useState<boolean>(false)

  const [permissions, setPermissions] = useState([])
  const [vaccountList, setVAccountList] = useState<any>([])

  const [useritem, setItem] = useState<UserRowType>({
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
    // nationality_code: '',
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
    isChecker: false
  })

  //search querys
  // ** States
  const [query, setQuery] = useState<QueryType>({
    username: '',
    id: '',
    firstname: '',
    lastname: '',
    status: '',
    email: '',
    mobilenumber: '',
    createdAtFrom: subMonths(new Date(), 1),
    createdAtTo: new Date()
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
  const [open, setOpen] = useState<boolean>(false)
  const [update, setUpdate] = useState<boolean>(false)
  const [resetpassOpen, setResetpassOpen] = useState<boolean>(false)
  const [resetpasexpdateOpen, setRestpasexpdateOpen] = useState<boolean>(false)
  const [CustomerTypes, setCustomerTypes] = useState<[]>([])
  const [groupType, setGroupType] = useState<string>('')
  const [customerType, setCustomerType] = useState<string>('')
  const [countryCode, setCountryCode] = useState<string>('')
  const [statenameCode, setStateNameCode] = useState<string>('')
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const [selectedClient, setSelectedClient] = useState<string>('')

  const handleResetpasswordToggole = () => setResetpassOpen(!resetpassOpen)

  const handleResetpasexpdateToggole = () => setRestpasexpdateOpen(!resetpasexpdateOpen)

  const handleDialogToggle = () => setOpen(!open)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClickOpen = () => setConfirmationopen(true)

  const handleClose = () => setConfirmationopen(false)

  const handleDateRangeChange = (dates: any) => {
    const [start, end] = dates

    setQuery({ ...query, createdAtFrom: start, createdAtTo: end })
  }

  const {
    reset,
    control,
    setValue,
    setError,
    handleSubmit,
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const options = ['Excel', 'Pdf']

  // ** States
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)

  // ** Ref
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleToggle = () => {
    setExportOpen(prevOpen => !prevOpen)
  }

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_customer({ type: options[index] })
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

  const handleActiveChecker = async (_id: string) => {
    if (_id.length <= 0) return
    const result = await changeCheckerStatus({ _id, pagination: paginationModel, query })
    // const result = await changeServiceStatus(_id)
    if (result.status) {
      toast.success(result.message)
      setData(result.data)
    }
  }

  const handleEditPermission = (row: UserRowType) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
    setValue('username', row.username)
    setValue('firstname', row.firstname)
    setValue('lastname', row.lastname)
    setValue('middlename', row.middlename)
    setValue('dateofbirth', new Date(row.dateofbirth ?? null))
    setValue('gender', row.gender)
    setValue('address1', row.address1)
    setValue('address2', row.address2)
    setValue('door_building_num', row.door_building_num)
    setValue('postal_code', row.postal_code)
    setValue('country_code', row.country_code)
    setValue('country_state_name', row.country_state_name)
    setValue('city_name', row.city_name)
    // setValue('nationality_code', row.nationality_code)
    setValue('status', row.status)
    setValue('email', row.email)
    setValue('mobilenumber', row.mobilenumber)
    setValue('positiontaking', Number(row.positiontaking))
    setValue('permissionId', row.permissionId._id)
    setValue('commission', row?.commission)
    setGroupType(row.groupType)
    setCustomerType(row.customerType)
    setCustomerTypes(row.groupType ? ObjectGroupType[row?.groupType] : [])
    // setSelectedVAccount(row?.bankAccount?._id)
    setCountryCode(row.country_code)
    setStateNameCode(row.country_state_name)
  }

  const handleDeletePermission = (row: UserRowType) => {
    handleClickOpen()
    setItem(row)
  }

  const handleRestpasswordPermission = (row: UserRowType) => {
    setItem(row)
    handleResetpasswordToggole()
  }

  const handleRestpasswordExpiredDate = (row: UserRowType) => {
    setItem(row)
    handleResetpasexpdateToggole()
  }

  const handleFormSubmit = handleSubmit(
    data => {
      console.log('Form submission attempted')
      onSubmit(data)
    },
    errors => {
      console.log('Form validation errors:', errors)
    }
  )

  const onSubmit = async (data: UserData) => {
    if (!groupType.length) {
      toast.error('Please select Group Type.')
      return
    }
    if (!customerType.length) {
      toast.error('Please select Customer Type.')
      return
    }
    if (City.getCitiesOfState(countryCode, statenameCode).length) {
      if (!data.city_name.length) {
        toast.error('Please Select City.')
        return
      }
    }
    // if (!selectedVAccount.length) {
    //   toast.error('Please select Bank account.')
    //   return
    // }

    if (update) {
      const param: updateUserParams = {
        pagenation: paginationModel,
        user: {
          ...data,
          _id: useritem._id,
          groupType: groupType,
          customerType: customerType
          // bankAccount: selectedVAccount
        },
        query
      }
      setLoading(true)
      const rdata = await update_user(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      if (!data.password || data.password.length < 6) {
        setError('password', {
          type: 'manual',
          message: 'Password is invalid. It must have more than 6 charaters at least.'
        })
        return
      }
      const param: createUserParams = {
        user: {
          ...data,
          groupType: groupType,
          customerType: customerType
          // bankAccount: selectedVAccount
        },
        pagenation: paginationModel,
        query
      }
      setLoading(true)
      const rdata = await create_user(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully created.')
        setData(rdata.data)
      }
    }
    handleDialogToggle()
  }

  const onDeleteSubmit = async () => {
    const rdata = await delete_user({ _id: useritem._id, pagenation: paginationModel, query })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 220,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip placement='top' title='Edit User Profile.'>
            <IconButton disabled={user?._id === row._id} onClick={() => handleEditPermission(row)}>
              <Icon icon='tabler:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip placement='top' title='Remove User.'>
            <IconButton disabled={(!isSuperAdmin(user?.permissionId?._id)|| user?._id === row._id)} onClick={() => handleDeletePermission(row)}>
              <Icon icon='tabler:trash' />
            </IconButton>
          </Tooltip>
          <Tooltip placement='top' title='Reset Password.'>
            <IconButton disabled={(user?._id === row._id)||user?._id === row._id} onClick={() => handleRestpasswordPermission(row)}>
              <Icon icon='tabler:lock' />
            </IconButton>
          </Tooltip>
          <Tooltip placement='top' title='Reset PasswordExpiredDate.'>
            <IconButton
              disabled={(!isSuperAdmin(user?.permissionId?._id)||user?._id === row._id)}
              onClick={() => handleRestpasswordExpiredDate(row)}
            >
              <Icon icon='tabler:calendar-x' />
            </IconButton>
          </Tooltip>
          <Tooltip placement='top' title='Activate/Deactivate Checker'>
            <IconButton disabled={user?._id === row._id} onClick={() => handleActiveChecker(row._id)}>
              <Icon icon={`${row.isChecker ? 'tabler:check' : 'tabler:ban'}`} />
            </IconButton>
          </Tooltip>
        </Box>
      )
    },
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'TWO',
      headerName: 'TWO STEP',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip placement='top' title='Enable Or Disable Google Auth.'>
            <FormControlLabel
              label=''
              control={<Switch checked={row.twostep} onChange={e => handleTwoStep(e, row)} />}
            />
          </Tooltip>
          <Tooltip placement='top' title='It will format Google Auth.'>
            <Button size='small' onClick={() => clearRest(row)}>
            2FA Reset
            </Button>
          </Tooltip>
        </Box>
      )
    },
    ...defaultColumns
  ]

  const handleTwoStep = async (e: React.ChangeEvent<HTMLInputElement>, row: UserRowType) => {
    setLoading(true)
    const rdata = await enable_twostep({ _id: row._id, pagenation: paginationModel, twostep: e.target.checked, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const clearRest = async (row: UserRowType) => {
    setLoading(true)
    const rdata = await clear_twostep({ _id: row._id, pagenation: paginationModel, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const resetSearch = async () => {
    setLoading(true)
    setQuery({
      username: '',
      id: '',
      firstname: '',
      lastname: '',
      status: '',
      email: '',
      mobilenumber: '',
      createdAtFrom: null,
      createdAtTo: null
    })
    const rdata = await get_users({ pagenation: paginationModel })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const getuserData = useCallback(async () => {
    setLoading(true)
    const rdata = await get_users({ pagenation: paginationModel, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel, query])

  useEffect(() => {
    getuserData()
  }, [getuserData])

  const init = useCallback(async () => {
    const rdata = await allget_permission()
    if (rdata.status) {
      setPermissions(rdata.data)
    }
    const rdata_ = await getAvailableDownload(admin_manage_export)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }
  }, [])

  const getBankAccounts = useCallback(async () => {
    const vdata = await getAllVaccount({ groupType })
    if (vdata.status) {
      setVAccountList(vdata.data)
    }
  }, [groupType])

  useEffect(() => {
    getBankAccounts()
  }, [getBankAccounts])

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
                Admin Users
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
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
                  onKeyPress={e => {
                    if (e.which == 13) getuserData()
                  }}
                  onChange={handleInputVal}
                  value={query.username}
                  fullWidth
                  name='username'
                  placeholder='Enter user name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getuserData()
                  }}
                  onChange={handleInputVal}
                  value={query.id}
                  fullWidth
                  name='id'
                  placeholder='Customer Id'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getuserData()
                  }}
                  onChange={handleInputVal}
                  value={query.firstname}
                  fullWidth
                  name='firstname'
                  placeholder='Enter Fist name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getuserData()
                  }}
                  onChange={handleInputVal}
                  value={query.lastname}
                  fullWidth
                  name='lastname'
                  placeholder='Enter Last name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getuserData()
                  }}
                  onChange={handleInputVal}
                  value={query.status}
                  fullWidth
                  name='status'
                  placeholder='Enter Address name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getuserData()
                  }}
                  onChange={handleInputVal}
                  value={query.email}
                  fullWidth
                  name='email'
                  placeholder='Enter Email'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getuserData()
                  }}
                  onChange={handleInputVal}
                  value={query.mobilenumber}
                  fullWidth
                  name='mobilenumber'
                  placeholder='Enter Mobile Number'
                />
              </Grid>
            </Grid>
            <Box display='flex' justifyContent='space-between' alignItems='center' p={5} pb={3}>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'start'
                }}
              >
                <Button
                  sx={{ mb: 2 }}
                  variant='contained'
                  onClick={() => {
                    handleDialogToggle()
                    setUpdate(false)
                    setValue('permissionId', '650de5ed31377e309497296e')
                  }}
                >
                  Add User
                </Button>
                <Button sx={{ mb: 2, float: 'left', ml: 4 }} variant='outlined' onClick={() => getuserData()}>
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
                              // disabled={index === 2}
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
              autoHeight
              rows={data.data}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>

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
            {update ? 'Update' : 'Add New'} User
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
            <form onSubmit={handleFormSubmit}>
              
              <Controller
                name='username'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    // disabled={update}
                    label='username'
                    onChange={onChange}
                    placeholder='username'
                    error={Boolean(errors.username)}
                    {...(errors.username && { helperText: errors.username.message })}
                  />
                )}
              />
              <Controller
                name='firstname'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='First Name'
                    onChange={onChange}
                    error={Boolean(errors.firstname)}
                    {...(errors.firstname && { helperText: errors.firstname.message })}
                  />
                )}
              />
              <Controller
                name='lastname'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Last Name'
                    onChange={onChange}
                    error={Boolean(errors.lastname)}
                    {...(errors.lastname && { helperText: errors.lastname.message })}
                  />
                )}
              />
              <Controller
                name='middlename'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Middle Name'
                    onChange={onChange}
                    error={Boolean(errors.lastname)}
                    {...(errors.lastname && { helperText: errors.lastname.message })}
                  />
                )}
              />
              <Controller
                name='dateofbirth'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }: any) => (
                  <DatePickerWrapper>
                    <DatePicker
                      showYearDropdown
                      showMonthDropdown
                      onChange={onChange}
                      selected={value}
                      customInput={
                        <CustomTextField
                          fullWidth
                          value={value}
                          sx={{ mb: 4 }}
                          label={'Date Of Birth'}
                          onChange={onChange}
                          error={Boolean(errors.dateofbirth)}
                          {...(errors.dateofbirth && { helperText: errors.dateofbirth.message })}
                        />
                      }
                    />
                  </DatePickerWrapper>
                )}
              />
              <Controller
                name='address1'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Address Line1'
                    onChange={onChange}
                    error={Boolean(errors.address1)}
                    {...(errors.address1 && { helperText: errors.address1.message })}
                  />
                )}
              />
              <Controller
                name='address2'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Address Line2'
                    onChange={onChange}
                    error={Boolean(errors.address2)}
                    {...(errors.address2 && { helperText: errors.address2.message })}
                  />
                )}
              />
              <Controller
                name='door_building_num'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Door Or Building Number'
                    onChange={onChange}
                    error={Boolean(errors.door_building_num)}
                    {...(errors.door_building_num && { helperText: errors.door_building_num.message })}
                  />
                )}
              />
              <Controller
                name='postal_code'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Postal Code (ZIP)'
                    onChange={onChange}
                    error={Boolean(errors.postal_code)}
                    {...(errors.postal_code && { helperText: errors.postal_code.message })}
                  />
                )}
              />
              <Controller
                name='country_code'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={value}
                    label='Select A Country'
                    onChange={(...eventsPrams) => {
                      setCountryCode(eventsPrams[0].target.value)
                      onChange(...eventsPrams)
                    }}
                    error={Boolean(errors.country_code)}
                    {...(errors.country_code && { helperText: errors.country_code.message })}
                  >
                    {Country.getAllCountries().map((country_: any) => (
                      <MenuItem key={country_.name} value={country_.isoCode}>
                        {country_.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              <Controller
                name='country_state_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={value}
                    label='Country State Name'
                    onChange={(...eventsPrams) => {
                      setStateNameCode(eventsPrams[0].target.value)
                      onChange(...eventsPrams)
                    }}
                    error={Boolean(errors.country_state_name)}
                    {...(errors.country_state_name && { helperText: errors.country_state_name.message })}
                  >
                    {State.getStatesOfCountry(countryCode).map((countryState: any) => (
                      <MenuItem key={countryState.name} value={countryState.isoCode}>
                        {countryState.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              {City.getCitiesOfState(countryCode, statenameCode).length ? (
                <Controller
                  name='city_name'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      sx={{ mb: 4 }}
                      select
                      fullWidth
                      value={value}
                      label='City Name'
                      onChange={onChange}
                      error={Boolean(errors.city_name)}
                      {...(errors.city_name && { helperText: errors.city_name.message })}
                    >
                      {City.getCitiesOfState(countryCode, statenameCode).map((countryCity: any) => (
                        <MenuItem key={countryCity.name} value={countryCity.name}>
                          {countryCity.name}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
              ) : (
                ''
              )}
              {/* <Controller
                name='nationality_code'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={value}
                    label='Select A Nationality Country'
                    onChange={onChange}
                    error={Boolean(errors.nationality_code)}
                    {...(errors.nationality_code && { helperText: errors.nationality_code.message })}
                  >
                    {Country.getAllCountries().map((countryName: any) => (
                      <MenuItem key={countryName.name} value={countryName.isoCode}>
                        {countryName.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              /> */}
              <Typography style={{fontSize:"0.8125rem"}}>
              Mobile Number
              </Typography>
              <Controller
                name='mobilenumber'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomPhoneTextField
                    defaultCountry={'us'}
                    value={value}
                    sx={{ width: '100%', marginBottom: 16 }}
                    handleOnChange={(phoneNumber: string) => {
                      onChange({ target: { value: phoneNumber } })
                    }}
                    error={Boolean(errors.mobilenumber)}
                    {...(errors.mobilenumber && { helperText: errors.mobilenumber.message })}
                  />
                )}
              />
              <Controller
                name='email'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='email'
                    // disabled={update}
                    onChange={onChange}
                    placeholder='email'
                    error={Boolean(errors.email)}
                    {...(errors.email && { helperText: errors.email.message })}
                  />
                )}
              />
              {!update && (
                <Controller
                  name='password'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange, onBlur } }) => (
                    <CustomTextField
                      fullWidth
                      value={value}
                      onBlur={onBlur}
                      label='Password'
                      onChange={onChange}
                      sx={{ mb: 4 }}
                      id='auth-login-v2-password'
                      error={Boolean(errors.password)}
                      {...(errors.password && { helperText: errors.password.message })}
                      type={showPassword ? 'text' : 'password'}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <IconButton
                              edge='end'
                              onMouseDown={e => e.preventDefault()}
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              <Icon fontSize='1.25rem' icon={showPassword ? 'tabler:eye' : 'tabler:eye-off'} />
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                    />
                  )}
                />
              )}

              <Controller
                name='permissionId'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Role'
                    onChange={onChange}
                    error={Boolean(errors.permissionId)}
                    {...(errors.permissionId && { helperText: errors.permissionId.message })}
                  >
                    {permissions.map((item: roleItemProps) => (
                      <MenuItem key={item.value} value={item.value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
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
                    disabled={!isSuperAdmin(user?.permissionId?._id)}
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
              <Controller
                name='commission'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    type='number'
                    value={value}
                    label='commission'
                    disabled={!isSuperAdmin(user?.permissionId?._id)}
                    onChange={onChange}
                    sx={{ mb: 4 }}
                    error={Boolean(errors.commission)}
                    {...(errors.commission && { helperText: errors.commission.message })}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>%</InputAdornment>
                    }}
                  />
                )}
              />

              <CustomTextField
                select
                fullWidth
                value={groupType}
                sx={{ mb: 4 }}
                label='Select Group Type'
                disabled={!isSuperAdmin(user?.permissionId?._id)}
                onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setGroupType(event.target.value)
                  setCustomerTypes(ObjectGroupType[event.target.value])
                }}
              >
                {GroupType.map((item, i) => (
                  <MenuItem value={item} key={i}>
                    {item}
                  </MenuItem>
                ))}
              </CustomTextField>
              <CustomTextField
                select
                fullWidth
                value={customerType}
                sx={{ mb: 4 }}
                label='Select Customer Type'
                disabled={!isSuperAdmin(user?.permissionId?._id)}
                onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setCustomerType(event.target.value)
                }}
              >
                {CustomerTypes.map((item, i) => (
                  <MenuItem value={item} key={i}>
                    {item}
                  </MenuItem>
                ))}
              </CustomTextField>

              {/* <CustomTextField
                select
                fullWidth
                value={selectedVAccount}
                sx={{ mb: 4 }}
                label='Select Customer Bank Account'
                onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setSelectedVAccount(event.target.value)
                }}
              >
                {vaccountList.map((item: any, i: number) => (
                  <MenuItem
                    disabled={item.mapped ? (item.id === useritem?.bankAccount?._id ? false : true) : false}
                    value={item.id}
                    key={i}
                  >
                    <div>
                      <strong>{item.name}</strong>
                      <br />
                      Account Number: {item.accountNumber} <br />
                      Bank: {item.bank} <br />
                      SWIFT: {item.swift}
                    </div>
                  </MenuItem>
                ))}
              </CustomTextField> */}

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update user' : 'Create user'}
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
      <RepasswordComponent setOpen={setResetpassOpen} open={resetpassOpen} item={useritem} />
      <RepasswordExpireDateComponent
        setOpen={setRestpasexpdateOpen}
        open={resetpasexpdateOpen}
        item={useritem}
        init={getuserData}
      />
    </>
  )
}

export default UserManage
