// ** React Imports
import { ChangeEvent, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react'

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
import {
  ButtonGroup,
  Checkbox,
  ClickAwayListener,
  DialogActions,
  DialogContentText,
  FormControlLabel,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper
} from '@mui/material'

import toast from 'react-hot-toast'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
// ** actions
import { getAvailableDownload, get_currencyList, get_org_users } from 'src/_api'
import { apidomain, Billing_Action, IBAN_ass, isSuperAdmin } from 'src/configs'
import { useAuth, useLoading } from 'src/hooks/useAuth'
// ** Third Party Imports
import {
  create_org_billing,
  delete_org_billing,
  get_org_billing,
  update_org_billing,
  export_org_billing
} from 'src/_api/organization/billing'
import { Column_OrgBillingTYPE } from 'src/_api/organization/billing/type'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

interface QueryType {
  createdAt: {
    start: Date | null
    end: Date | null
  }
  name: string
}

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  bank_charges: yup.boolean().optional(),
  own_inward_float: yup.number().min(0, 'Own Inward Float must be greater than or equal to zero').required('Own Inward float is required'),
  own_inward_fixed: yup.number().min(0, 'Own Inward Fixed must be greater than or equal to zero').required('Inward fixed is required'),
  own_outward_float: yup.number().min(0, 'Own Outward Float must be greater than or equal to zero').required('outward float is required'),
  own_outward_fixed: yup.number().min(0, 'Own Outward Fixed must be greater than or equal to zero').required('outward fixed is required'),

  Customer_inward_float: yup.number().min(0, 'Customer Inward Float must be greater than or equal to zero').required('Customer Inward float is required'),
  Customer_inward_fixed: yup.number().min(0, 'Customer Inward Fixed must be greater than or equal to zero').required('Customer Inward fixed is required'),
  Customer_outward_float: yup.number().min(0, 'Customer Outward Float must be greater than or equal to zero').required('Customer outward float is required'),
  Customer_outward_fixed: yup.number().min(0, 'Customer Outward Fixed must be greater than or equal to zero').required('Customer outward fixed is required'),

  Customer_manual_float: yup.number().min(0, 'Customer Manual Float must be greater than or equal to zero').required('Customer Manual Float is required'),
  Customer_manual_fixed: yup.number().min(0, 'Customer Manual Fixed must be greater than or equal to zero').required('Customer Manual Fixed is required'),
  own_manual_float: yup.number().min(0, 'Own Manual Float must be greater than or equal to zero').required('Own Manual Float is required'),
  own_manual_fixed: yup.number().min(0, 'Own Manual Fixed must be greater than or equal to zero').required('Own Manual Fixed is required'),

  External_inward_float: yup.number().min(0, 'External Inward Float must be greater than or equal to zero').required('External Inward float is required'),
  External_inward_fixed: yup.number().min(0, 'External Inward Fixed must be greater than or equal to zero').required('External Inward fixed is required'),
  External_outward_float: yup.number().min(0, 'External Outward Float must be greater than or equal to zero').required('External outward float is required'),
  External_outward_fixed: yup.number().min(0, 'External Outward Fixed must be greater than or equal to zero').required('External outward fixed is required'),

  Payee_inward_float: yup.number().min(0, 'Payee Inward Float must be greater than or equal to zero').required('Payee Inward float is required'),
  Payee_inward_fixed: yup.number().min(0, 'Payee Inward Fixed must be greater than or equal to zero').required('Payee Inward fixed is required'),
  Payee_outward_float: yup.number().min(0, 'Payee Outward Float must be greater than or equal to zero').required('Payee outward float is required'),
  Payee_outward_fixed: yup.number().min(0, 'Payee Outward Fixed must be greater than or equal to zero').required('Payee outward fixed is required'),

  own_stablecoin_inward_float: yup.number().min(0, 'Own Stablecoin Inward Float must be greater than or equal to zero').required('Own Stablecoin Inward Float is required'),
  own_stablecoin_inward_fixed: yup.number().min(0, 'Own Stablecoin Inward Fixed must be greater than or equal to zero').required('Own Stablecoin Inward Fixed is required'),
  own_stablecoin_swap_float: yup.number().min(0, 'Own Stablecoin Swap Float must be greater than or equal to zero').required('Own Stablecoin Swap Float'),
  own_stablecoin_swap_fixed: yup.number().min(0, 'Own Stablecoin Swap Fixed must be greater than or equal to zero').required('Own stablecoin Swap Fixed'),
  own_stablecoin_outward_float: yup.number().min(0, 'Own Stablecoin Outward Float must be greater than or equal to zero').required('Own Stablecoin Outward Float'),
  own_stablecoin_outward_fixed: yup.number().min(0, 'Own Stablecoin Outward Fixed must be greater than or equal to zero').required('Own Stablecoin Outward Fixed'),

  customer_stablecoin_inward_float: yup.number().min(0, 'Customer Stablecoin Inward Float must be greater than or equal to zero').required('Customer Stablecoin Inward Float is required'),
  customer_stablecoin_inward_fixed: yup.number().min(0, 'Customer Stablecoin Inward Fixed must be greater than or equal to zero').required('Customer Stablecoin Inward Fixed is required'),
  customer_stablecoin_swap_float: yup.number().min(0, 'Customer Stablecoin Swap Float must be greater than or equal to zero').required('Customer Stablecoin Swap Float'),
  customer_stablecoin_swap_fixed: yup.number().min(0, 'Customer Stablecoin Swap Fixed must be greater than or equal to zero').required('Customer stablecoin Swap Fixed'),
  customer_stablecoin_outward_float: yup.number().min(0, 'Customer Stablecoin Outward Float must be greater than or equal to zero').required('Customer Stablecoin Outward Float'),
  customer_stablecoin_outward_fixed: yup.number().min(0, 'Customer Stablecoin Outward Fixed must be greater than or equal to zero').required('Customer Stablecoin Outward Fixed'),

  account_opening_cost: yup.number().min(0, 'Account Opening Cost must be greater than or equal to zero').required('Account Opening Cost is required'),
  account_modification: yup.number().min(0, 'Account Modification must be greater than or equal to zero').required('Account Modification is required'),
  account_mmg: yup.number().min(0, 'Account Mmg must be greater than or equal to zero').required('Account Mmg is required'),
  min_deposit: yup.number().min(0, 'Min Deposit must be greater than or equal to zero').required('Min Deposit is required'),
  min_account_balance: yup.number().min(0, 'Min Account Balance must be greater than or equal to zero').required('Min Account Balance is required'),
  usdt_deposit: yup.number().min(0, 'USDT Deposit must be greater than or equal to zero').required('USDT Deposit is required'),
  usdt_withdraw: yup.number().min(0, 'USDT Withdraw must be greater than or equal to zero').required('USDT Withdraw is required'),
  currency: yup.string().required('Currency is required'),

})

interface CellType {
  row: Column_OrgBillingTYPE
}

const BpayInfoComponent = () => {
  const { user } = useAuth()
  // ** State

  const billingLists = [
    {
      name: 'own_inward_float',
      label: 'Own Inward float'
    },
    {
      name: 'own_inward_fixed',
      label: 'Own Inward Fixed'
    },
    {
      name: 'own_outward_float',
      label: 'Own Outward Float'
    },
    {
      name: 'own_outward_fixed',
      label: 'Own Outward Fixed'
    },
    {
      name: 'Customer_inward_float',
      label: 'Customer Inward Float'
    },
    {
      name: 'Customer_inward_fixed',
      label: 'Customer Inward Fixed'
    },
    {
      name: 'Customer_outward_float',
      label: 'Customer Outward Float'
    },
    {
      name: 'Customer_outward_fixed',
      label: 'Customer Outward Fixed'
    },
    {
      name: 'Customer_manual_float',
      label: 'Customer Manual Float'
    },
    {
      name: 'Customer_manual_fixed',
      label: 'Customer Manual Fixed'
    },
    {
      name: 'own_manual_float',
      label: 'Own Manual Float'
    },
    {
      name: 'own_manual_fixed',
      label: 'Own Manual Fixed'
    },
    {
      name: 'External_inward_float',
      label: 'External Inward Float'
    },
    {
      name: 'External_inward_fixed',
      label: 'External Inward Fixed'
    },
    {
      name: 'External_outward_float',
      label: 'External Outward Float'
    },
    {
      name: 'External_outward_fixed',
      label: 'External Outward Fixed'
    },
    {
      name: 'Payee_inward_float',
      label: 'Payee Inward Float'
    },
    {
      name: 'Payee_inward_fixed',
      label: 'Payee Inward Fixed'
    },
    {
      name: 'Payee_outward_float',
      label: 'Payee Outward Float'
    },
    {
      name: 'Payee_outward_fixed',
      label: 'Payee Outward Fixed'
    },
    {
      name: 'own_stablecoin_inward_float',
      label: 'Own Stablecoin Inward Float'
    },
    {
      name: 'own_stablecoin_inward_fixed',
      label: 'Own Stablecoin Inward Fixed'
    },
    {
      name: 'own_stablecoin_swap_float',
      label: 'Own Stablecoin Swap Float'
    },
    {
      name: 'own_stablecoin_swap_fixed',
      label: 'Own Stablecoin Swap Fixed'
    },
    {
      name: 'own_stablecoin_outward_float',
      label: 'Own Stablecoin Outward Float'
    },
    {
      name: 'own_stablecoin_outward_fixed',
      label: 'Own Stablecoin Outward Fixed'
    },
    {
      name: 'customer_stablecoin_inward_float',
      label: 'Customer Stablecoin Inward Float'
    },
    {
      name: 'customer_stablecoin_inward_fixed',
      label: 'Customer Stablecoin Inward Fixed'
    },
    {
      name: 'customer_stablecoin_swap_float',
      label: 'Customer Stablecoin Swap Float'
    },
    {
      name: 'customer_stablecoin_swap_fixed',
      label: 'Customer Stablecoin Swap Fixed'
    },
    {
      name: 'customer_stablecoin_outward_float',
      label: 'Customer Stablecoin Outward Float'
    },
    {
      name: 'customer_stablecoin_outward_fixed',
      label: 'Customer Stablecoin Outward Fixed'
    },
    {
      name: 'account_opening_cost',
      label: 'Account Opening Cost'
    },
    {
      name: 'account_modification',
      label: 'Account Modification'
    },
    {
      name: 'account_mmg',
      label: 'Account Mmg'
    },
    {
      name: 'min_deposit',
      label: 'Min Deposit'
    },
    {
      name: 'min_account_balance',
      label: 'Min Account Balance'
    },
    {
      name: 'usdt_deposit',
      label: 'USDT Deposit'
    },
    {
      name: 'usdt_withdraw',
      label: 'USDT Withdraw'
    },
  ]

  const defaultValues: Column_OrgBillingTYPE = {
    name: '',
    bank_charges: false,
    own_inward_float: 0,
    own_inward_fixed: 0,
    own_outward_float: 0,
    own_outward_fixed: 0,
    Customer_inward_float: 0,
    Customer_inward_fixed: 0,
    Customer_outward_float: 0,
    Customer_outward_fixed: 0,

    Customer_manual_float: 0,
    Customer_manual_fixed: 0,
    own_manual_float: 0,
    own_manual_fixed: 0,

    External_inward_float: 0,
    External_inward_fixed: 0,
    External_outward_float: 0,
    External_outward_fixed: 0,
    Payee_inward_float: 0,
    Payee_inward_fixed: 0,
    Payee_outward_float: 0,
    Payee_outward_fixed: 0,

    own_stablecoin_inward_float: 0,
    own_stablecoin_inward_fixed: 0,
    own_stablecoin_swap_float: 0,
    own_stablecoin_swap_fixed: 0,
    own_stablecoin_outward_float: 0,
    own_stablecoin_outward_fixed: 0,
    customer_stablecoin_inward_float: 0,
    customer_stablecoin_inward_fixed: 0,
    customer_stablecoin_swap_float: 0,
    customer_stablecoin_swap_fixed: 0,
    customer_stablecoin_outward_float: 0,
    customer_stablecoin_outward_fixed: 0,

    account_opening_cost: 0,
    account_modification: 0,
    account_mmg: 0,
    min_deposit: 0,
    min_account_balance: 0,
    currency: '',
    usdt_deposit: 0,
    usdt_withdraw: 0,
  }

  // billingLists.map((item: any) => {
  //   defaultValues[item.name] = 0;
  // });

  const defaultColumns: GridColDef[] = [
    {
      flex: 0.25,
      field: 'id',
      minWidth: 200,
      headerName: 'id',
      renderCell: ({ row }: CellType) => (
        <Typography
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
          onClick={() => {
            AccountDetailToggle()
            setItem(row)
          }}
        >
          {row.id}
        </Typography>
      )
    },

    {
      flex: 0.25,
      field: 'name',
      minWidth: 200,
      headerName: 'name',
      renderCell: ({ row }: CellType) => (
        <Typography
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
          onClick={() => {
            AccountDetailToggle()
            setItem(row)
          }}
        >
          {row.name}
        </Typography>
      )
    }

    // {
    //   flex: 0.25,
    //   field: 'createdby',
    //   minWidth: 200,
    //   headerName: 'updated by user',
    //   renderCell: ({ row }: CellType) => <>{row.created_userid?.email}</>
    // },
    // {
    //   flex: 0.25,
    //   field: 'createdAt',
    //   minWidth: 200,
    //   headerName: 'Created At',
    //   renderCell: ({ row }: CellType) => row?.createdAt?.toString().split('.')[0]
    // },
    // {
    //   flex: 0.25,
    //   field: 'updatedAt',
    //   minWidth: 200,
    //   headerName: 'Updated At',
    //   renderCell: ({ row }: CellType) => row?.updatedAt?.toString().split('.')[0]
    // }
  ]
  //**export pdf and exel */
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const [isActionavailable, setIsActionavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const [orgUserList, setOrgUserList] = useState<any[]>([])

  const handleClose = () => setConfirmationopen(false)
  const [currencyList, setCurrencyList] = useState<any>([])

  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [item, setItem] = useState<Column_OrgBillingTYPE>({
    name: '',
    // org_userid: null,
    created_userid: null,
    bank_charges: false,
    own_inward_float: 0,
    own_inward_fixed: 0,
    own_outward_float: 0,
    own_outward_fixed: 0,
    Customer_inward_float: 0,
    Customer_inward_fixed: 0,
    Customer_outward_float: 0,
    Customer_outward_fixed: 0,

    Customer_manual_float: 0,
    Customer_manual_fixed: 0,
    own_manual_float: 0,
    own_manual_fixed: 0,

    External_inward_float: 0,
    External_inward_fixed: 0,
    External_outward_float: 0,
    External_outward_fixed: 0,
    Payee_inward_float: 0,
    Payee_inward_fixed: 0,
    Payee_outward_float: 0,
    Payee_outward_fixed: 0,

    own_stablecoin_inward_float: 0,
    own_stablecoin_inward_fixed: 0,
    own_stablecoin_swap_float: 0,
    own_stablecoin_swap_fixed: 0,
    own_stablecoin_outward_float: 0,
    own_stablecoin_outward_fixed: 0,
    customer_stablecoin_inward_float: 0,
    customer_stablecoin_inward_fixed: 0,
    customer_stablecoin_swap_float: 0,
    customer_stablecoin_swap_fixed: 0,
    customer_stablecoin_outward_float: 0,
    customer_stablecoin_outward_fixed: 0,

    account_opening_cost: 0,
    account_modification: 0,
    account_mmg: 0,
    min_deposit: 0,
    min_account_balance: 0,
    currency: '',
    usdt_deposit: 0,
    usdt_withdraw: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    id: '',
    _id: ''
  })
  const [isUpdate, setIsUpdate] = useState<boolean>(false)

  // ** States
  const [query, setQuery] = useState<QueryType>({
    createdAt: {
      start: null,
      end: null
    },
    name: ''
  })
  const [accountdetailopen, setAccountdetailopen] = useState<boolean>(false)

  const AccountDetailToggle = () =>
    setAccountdetailopen(prev => {
      return !prev
    })
  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_org_billing(options[index])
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

  const handleToggle = () => setExportOpen(prevOpen => !prevOpen)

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
  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)

  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const handleEditPermission = (row: Column_OrgBillingTYPE) => {
    setIsUpdate(true)
    setItem(row)
    setOpen(true)
    setValue('name', row.name)
    setValue('bank_charges', row.bank_charges)

    setValue('own_inward_float', row.own_inward_float)
    setValue('own_inward_fixed', row.own_inward_fixed)
    setValue('own_outward_float', row.own_outward_float)
    setValue('own_outward_fixed', row.own_outward_fixed)

    setValue('Customer_outward_fixed', row.Customer_outward_fixed)
    setValue('Customer_outward_float', row.Customer_outward_float)
    setValue('Customer_inward_fixed', row.Customer_inward_fixed)
    setValue('Customer_inward_float', row.Customer_inward_float)

    setValue('Customer_manual_float', row.Customer_manual_float)
    setValue('Customer_manual_fixed', row.Customer_manual_fixed)
    setValue('own_manual_float', row.own_manual_float)
    setValue('own_manual_fixed', row.own_manual_fixed)

    setValue('External_outward_fixed', row.External_outward_fixed)
    setValue('External_outward_float', row.External_outward_float)
    setValue('External_inward_fixed', row.External_inward_fixed)
    setValue('External_inward_float', row.External_inward_float)

    setValue('Payee_outward_fixed', row.Payee_outward_fixed)
    setValue('Payee_outward_float', row.Payee_outward_float)
    setValue('Payee_inward_fixed', row.Payee_inward_fixed)
    setValue('Payee_inward_float', row.Payee_inward_float)

    setValue('own_stablecoin_inward_float', row.own_stablecoin_inward_float)
    setValue('own_stablecoin_inward_fixed', row.own_stablecoin_inward_fixed)
    setValue('own_stablecoin_swap_float', row.own_stablecoin_swap_float)
    setValue('own_stablecoin_swap_fixed', row.own_stablecoin_swap_fixed)
    setValue('own_stablecoin_outward_float', row.own_stablecoin_outward_float)
    setValue('own_stablecoin_outward_fixed', row.own_stablecoin_outward_fixed)

    setValue('customer_stablecoin_inward_float', row.customer_stablecoin_inward_float)
    setValue('customer_stablecoin_inward_fixed', row.customer_stablecoin_inward_fixed)
    setValue('customer_stablecoin_swap_float', row.customer_stablecoin_swap_float)
    setValue('customer_stablecoin_swap_fixed', row.customer_stablecoin_swap_fixed)
    setValue('customer_stablecoin_outward_float', row.customer_stablecoin_outward_float)
    setValue('customer_stablecoin_outward_fixed', row.customer_stablecoin_outward_fixed)

    setValue('account_opening_cost', row.account_opening_cost)
    setValue('account_modification', row.account_modification)
    setValue('account_mmg', row.account_mmg)
    setValue('min_deposit', row.min_deposit)
    setValue('min_account_balance', row.min_account_balance)
    setValue('currency', row.currency?.id)
    setValue('usdt_deposit', row.usdt_deposit)
    setValue('usdt_withdraw', row.usdt_withdraw)
  }

  const handleAddBtn = () => {
    // setValue('name', '')
    // setValue('bank_charges', false)

    // setValue('own_inward_float', 0)
    // setValue('own_inward_fixed', 0)
    // setValue('own_outward_float', 0)
    // setValue('own_outward_fixed', 0)

    // setValue('Customer_outward_fixed', 0)
    // setValue('Customer_outward_float', 0)
    // setValue('Customer_inward_fixed', 0)
    // setValue('Customer_inward_float', 0)

    // setValue('Customer_manual_float', 0)
    // setValue('Customer_manual_fixed', 0)
    // setValue('own_manual_float', 0)
    // setValue('own_manual_fixed', 0)

    // setValue('External_outward_fixed', 0)
    // setValue('External_outward_float', 0)
    // setValue('External_inward_fixed', 0)
    // setValue('External_inward_float', 0)

    // setValue('Payee_outward_fixed', 0)
    // setValue('Payee_outward_float', 0)
    // setValue('Payee_inward_fixed', 0)
    // setValue('Payee_inward_float', 0)

    // setValue('account_opening_cost', 0)
    // setValue('account_modification', '')
    // setValue('account_mmg', '')
    // setValue('min_deposit', 0)
    // setValue('min_account_balance', 0)
    // setValue('currency', '')
    // setValue('usdt_deposit', 0)
    // setValue('usdt_withdraw', 0)

    setIsUpdate(false)
    setOpen(true)
  }

  const onSubmit = async (row: Column_OrgBillingTYPE) => {
    setLoading(true)
    let param = {
      ...row
    }
    let rdata: any
    if (isUpdate) {
      rdata = await update_org_billing({
        pagination: paginationModel,
        params: { ...param, _id: item?._id }
      })
    } else {
      rdata = await create_org_billing({
        pagination: paginationModel,
        params: param
      })
    }
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully updated.')
      setData(rdata.data)
    }
    handleDialogToggle()
    reset()
  }

  let columns: GridColDef[] = defaultColumns
  if (isSuperAdmin(user?.permissionId._id)) {
    columns = [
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
            <IconButton onClick={() => handleDelete(row)}>
              <Icon icon='tabler:trash' />
            </IconButton>
          </Box>
        )
      },

      ...defaultColumns
    ]
  }

  const handleDelete = (row: Column_OrgBillingTYPE) => {
    setConfirmationopen(true)
    setItem(row)
  }

  const onDeleteSubmit = async () => {
    setLoading(true)
    const rdata = await delete_org_billing({ _id: item?._id, pagination: paginationModel })
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
  }
  const handleInputVal = (event: any) => {
    setQuery({ ...query, [event.target.name]: event.target.value })
  }

  const getdata_pageload = useCallback(async () => {
    setLoading(true)
    const query_ = {
      createdAt: query.createdAt,
      name: query.name
    }
    const rdata = await get_org_billing({ pagination: paginationModel, query: query_ })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }, [query, paginationModel])

  const resetSearch = async () => {
    setQuery({
      createdAt: {
        start: null,
        end: null
      },
      name: ''
    })
  }

  const init = useCallback(async () => {
    const rdata_ = await getAvailableDownload(IBAN_ass)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }
    const rdata__ = await getAvailableDownload(Billing_Action)
    if (rdata__.status && rdata__.data) {
      setIsActionavailable(true)
    }
    get_org_users().then(cdata => {
      if (cdata.status) {
        setOrgUserList(cdata.data)
      }
    })
    const cdata = await get_currencyList()
    if (cdata.status) {
      setCurrencyList(cdata.data)
      setValue('currency', cdata.data.find((currency: any) => currency.label === 'USD').value)
    }

    // const vaults_va = await get_all_dashboard_vaccounts_va()
    // if (vaults_va.status) {
    //   setVaultsVaAccountList(vaults_va.data)
    // }
  }, [])

  useEffect(() => {
    init()
  }, [])

  useEffect(() => {
    getdata_pageload()
  }, [getdata_pageload])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Billing Scheme
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>

        <Grid item xs={12}>
          <Card>
            <Grid container padding={3} gap={2}>
              <Grid md={2} item>
                <CustomTextField
                  fullWidth
                  value={query.name}
                  name='name'
                  sx={{ mb: 4 }}
                  label='name'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid md={2} item display='flex' alignItems='center' justifyContent={'space-between'} gap={3}>
                <Button variant='outlined' onClick={() => getdata_pageload()}>
                  Search
                </Button>
                <Button variant='outlined' onClick={() => resetSearch()}>
                  Clear
                </Button>
              </Grid>
            </Grid>
            <Grid
              container
              display={'flex'}
              justifyContent={'space-between'}
              gap={'1'}
              padding={'0.5rem'}
              alignItems={'center'}
            >
              {isSuperAdmin(user?.permissionId?._id) && (
                <Grid item sx={{ pl: 2 }} md={3}>
                  <Button size='small' variant='contained' onClick={() => handleAddBtn()}>
                    Create Billing Scheme
                  </Button>
                </Grid>
              )}

              <Grid item md={2} pr={3}>
                {isexportavailable ? (
                  <ButtonGroup
                    size='small'
                    sx={{ float: 'right' }}
                    variant='contained'
                    ref={anchorRef}
                    aria-label='split button'
                  >
                    <Button onClick={handleToggle}>{'EXPORT'}</Button>
                    <Button
                      sx={{ px: '0' }}
                      aria-haspopup='menu'
                      onClick={handleToggle}
                      aria-label='select merge strategy'
                      aria-expanded={exportopen ? 'true' : undefined}
                      aria-controls={exportopen ? 'split-button-menu' : undefined}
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
                          <MenuList id='split-button-menu'>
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
              </Grid>
            </Grid>
            <DataGrid
              // rowHeight={100}
              autoHeight
              rows={data.data}
              columns={columns}
              // columns={isActionavailable ? columns : columns.splice(1, columns.length - 1)}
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
            {isUpdate ? 'Update Billing Scheme' : 'Create Billing Scheme'}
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
            <form style={{ width: '100%' }} onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='name'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Billing Scheme Name'
                    onChange={onChange}
                    error={Boolean(errors.name)}
                    {...(errors.name && { helperText: errors.name.message })}
                  />
                )}
              />

              <Controller
                name='bank_charges'
                control={control}
                rules={{ required: false }}
                render={({ field: { value, onChange } }) => (
                  <FormControlLabel
                    label='Bank Charges'
                    control={<Checkbox checked={value} onChange={onChange} name='controlled' />}
                  />
                )}
              />
              <Controller
                name='currency'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    defaultValue={(currencyList?.find((currency: any) => currency.label === 'USD')).value}
                    sx={{ mb: 4 }}
                    label='Select Currency'
                    onChange={onChange}
                  >
                    {currencyList.map((item: any, index: number) => (
                      <MenuItem key={index} value={item.value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              {billingLists && billingLists.map((list: any, inx: number) => (
                <Controller
                  name={list.name}
                  rules={{ required: true }}
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      fullWidth
                      inputProps={{ step: 0.01 }}
                      value={value}
                      sx={{ mb: 4 }}
                      label={list.label}
                      onChange={onChange}
                      type='number'
                      error={Boolean(errors[list.name as keyof typeof errors])}
                      {...(errors[list.name as keyof typeof errors] && { helperText: errors[list.name as keyof typeof errors]?.message as string })}
                    />
                  )}
                />
              ))}
              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {!isUpdate ? 'Add' : 'Update'}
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

      <Dialog
        open={accountdetailopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        maxWidth='md'
        fullWidth
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            AccountDetailToggle()
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Biling Scheme Detail</DialogTitle>
        <DialogContent>
          <CustomTextField fullWidth value={item.name} sx={{ mb: 4 }} label='name' disabled />
          <FormControlLabel
            label='Bank Charges'
            control={<Checkbox checked={item.bank_charges} disabled name='bank_charges' />}
          />
          <CustomTextField fullWidth value={item.own_inward_float} sx={{ mb: 4 }} label='own_inward_float' disabled />
          <CustomTextField fullWidth value={item.currency?.currency} sx={{ mb: 4 }} label='Currency' disabled />
          <CustomTextField fullWidth value={item.own_inward_float} sx={{ mb: 4 }} label='own_inward_float' disabled />
          <CustomTextField fullWidth value={item.own_inward_fixed} sx={{ mb: 4 }} label='own_inward_fixed' disabled />
          <CustomTextField fullWidth value={item.own_outward_float} sx={{ mb: 4 }} label='own_outward_float' disabled />
          <CustomTextField fullWidth value={item.own_outward_fixed} sx={{ mb: 4 }} label='own_outward_fixed' disabled />

          <CustomTextField
            fullWidth
            value={item.Customer_inward_float}
            sx={{ mb: 4 }}
            label='Customer_inward_float'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.Customer_inward_fixed}
            sx={{ mb: 4 }}
            label='Customer_inward_fixed'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.Customer_outward_float}
            sx={{ mb: 4 }}
            label='Customer_outward_float'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.Customer_outward_fixed}
            sx={{ mb: 4 }}
            label='Customer_outward_fixed'
            disabled
          />

          <CustomTextField
            fullWidth
            value={item.External_inward_float}
            sx={{ mb: 4 }}
            label='External_inward_float'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.External_inward_fixed}
            sx={{ mb: 4 }}
            label='External_inward_fixed'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.External_outward_float}
            sx={{ mb: 4 }}
            label='External_outward_float'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.External_outward_fixed}
            sx={{ mb: 4 }}
            label='External_outward_fixed'
            disabled
          />

          <CustomTextField
            fullWidth
            value={item.Payee_inward_float}
            sx={{ mb: 4 }}
            label='Payee_inward_float'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.Payee_inward_fixed}
            sx={{ mb: 4 }}
            label='Payee_inward_fixed'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.Payee_outward_float}
            sx={{ mb: 4 }}
            label='Payee_outward_float'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.Payee_outward_fixed}
            sx={{ mb: 4 }}
            label='Payee_outward_fixed'
            disabled
          />

          <CustomTextField
            fullWidth
            value={item.account_opening_cost}
            sx={{ mb: 4 }}
            label='account_opening_cost'
            disabled
          />
          <CustomTextField
            fullWidth
            value={item.account_modification}
            sx={{ mb: 4 }}
            label='account_modification'
            disabled
          />
          <CustomTextField fullWidth value={item.account_mmg} sx={{ mb: 4 }} label='account_mmg' disabled />
          <CustomTextField fullWidth value={item.min_deposit} sx={{ mb: 4 }} label='min_deposit' disabled />

          <CustomTextField
            fullWidth
            value={item.min_account_balance}
            sx={{ mb: 4 }}
            label='min_account_balance'
            disabled
          />
          <CustomTextField fullWidth value={item.usdt_deposit} sx={{ mb: 4 }} label='usdt_deposit' disabled />
          <CustomTextField fullWidth value={item.usdt_withdraw} sx={{ mb: 4 }} label='usdt_withdraw' disabled />
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={AccountDetailToggle}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default BpayInfoComponent
