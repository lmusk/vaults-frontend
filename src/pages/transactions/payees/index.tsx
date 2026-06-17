// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, use, useCallback, useEffect, useRef, useState } from 'react'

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
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertLinkIcon from '@mui/icons-material/InsertLink';

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomPhoneTextField from 'src/@core/components/mui/phonetext-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import {
  getPayeesByPagenation,
  createPayee,
  get_currencyList,
  changePayeesStatus,
  delPayees,
  editPayees,
  uploadPayeeFile,
  exportPayees,
  get_org_users,
  get_org_members,
  cretePayeeWithoutFile
} from 'src/_api'
import {
  apidomain,
  isSuperAdmin,
} from 'src/configs'
import toast from 'react-hot-toast'
import {
  ButtonGroup,
  ClickAwayListener,
  DialogActions,
  DialogContentText,
  FormControlLabel,
  Grow,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Switch,
  Tooltip
} from '@mui/material'
import { PayeeRowType, updatePayeesParams } from 'src/types/apps/payeeType'
import { ThemeColor } from 'src/@core/layouts/types'
import { useAuth, useLoading } from 'src/hooks/useAuth'
import { Theme, useTheme } from '@mui/material/styles'

import { Country, State, City } from 'country-state-city'
import useClipboard from 'src/@core/hooks/useClipboard'
import styled from '@emotion/styled'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

interface PayeeData {
  // For Company Details of SENDER
  sender_company_name: string,
  sender_registration_num: string,
  sender_phone_num: string,
  sender_country_of_incorporation: string,
  sender_address1: string,
  sender_address2: string,
  sender_com_state: string,
  sender_com_city: string,
  sender_post_code: string,
  relationship_with_receiver: string,
  sender_kyt_document: string,
  // For Company Details of RECEIVER
  receiver_type: string,
  receiver_company_name: string,
  receiver_registration_num: string,
  receiver_phone_num: string,
  receiver_country_of_incorporation: string,
  receiver_address1: string,
  receiver_address2: string,
  receiver_com_state: string,
  receiver_com_city: string,
  receiver_post_code: string,
  receiver_kyt_document: string,
  // For Bank Details
  bank_name: string,
  bank_country: string,
  currency: string,
  bank_account_num: string,
  receiver_bank_name: string,
  bic_swift: string,
  intermediary_bank_swift_code: string,
  bank_ABA: string,
  intermediary_bank_name: string,
  beneficiary_kyt_document: string

  organization?: string,
}

interface QueryType {
  sender_company_name: string,
  receiver_company_name: string,
  bank_name: string,
  bank_account_num: string,
  receiver_bank_name: string,
  bank_country: any,
  currency: any,
  bic_swift: string
}
const schema = yup.object().shape({
  // For Company Details of SENDER
  sender_company_name: yup.string().required(),
  // sender_registration_num: yup.string().required(),
  sender_phone_num: yup.string().required(),
  sender_country_of_incorporation: yup.string().required(),
  sender_address1: yup.string().required(),
  sender_address2: yup.string().required(),
  sender_com_state: yup.string().required(),
  sender_post_code: yup.string().required(),
  relationship_with_receiver: yup.string().required(),
  // sender_kyt_document: yup.string().required(),
  // // For Company Details of RECEIVER
  receiver_company_name: yup.string().required(),
  // receiver_registration_num: yup.string().required(),
  receiver_phone_num: yup.string().required(),
  // receiver_country_of_incorporation: yup.string().required(),
  receiver_address1: yup.string().required(),
  receiver_address2: yup.string().required(),
  // receiver_com_state: yup.string().required(),
  receiver_post_code: yup.string().required(),
  // receiver_kyt_document: yup.string().required(),
  // // For Bank Details
  bank_name: yup.string().required(),
  bank_country: yup.string().required(),
  currency: yup.string().required(),
  bank_account_num: yup.string().required(),
  receiver_bank_name: yup.string().required(),
  bic_swift: yup.string().required(),
  // beneficiary_kyt_document: yup.string().required(),
})

const defaultValues = {
  // For Company Details of SENDER
  sender_company_name: '',
  sender_registration_num: '',
  sender_phone_num: '',
  sender_country_of_incorporation: '',
  sender_address1: '',
  sender_address2: '',
  sender_com_state: '',
  sender_com_city: '',
  sender_post_code: '',
  relationship_with_receiver: '',
  sender_kyt_document: '',
  sender_filename: '',
  // For Company Details of RECEIVER
  receiver_type: 'company',
  receiver_company_name: '',
  receiver_registration_num: '',
  receiver_phone_num: '',
  receiver_country_of_incorporation: '',
  receiver_address1: '',
  receiver_address2: '',
  receiver_com_state: '',
  receiver_com_city: '',
  receiver_post_code: '',
  receiver_kyt_document: '',
  receiver_filename: '',
  // For Bank Details
  bank_name: '',
  bank_country: '',
  currency: '',
  bank_account_num: '',
  receiver_bank_name: '',
  bic_swift: '',
  intermediary_bank_swift_code: '',
  bank_ABA: '',
  intermediary_bank_name: '',
  beneficiary_kyt_document: '',
  bank_filename: ''
}

interface CellType {
  row: PayeeRowType
}

const relationships = ["Self", "Family", "Friend", "Business", "Employee", "Employee", "Supplier/Vendor", "Charity/Nonprofit", "Government", "Other"]

function Payees() {
  const { user } = useAuth()
  const theme = useTheme()
  const { setLoading } = useLoading()
  const clipboard = useClipboard()

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [open, setOpen] = useState<boolean>(false)
  const [payeesdetailopen, setPayeesdetailopen] = useState<boolean>(false)
  const [update, setUpdate] = useState<boolean>(false)
  const [senderCountryCode, setSenderCountryCode] = useState<string>('')
  const [senderStateNameCode, setSenderStateNameCode] = useState<string>('')
  const [receiverCountryCode, setReceiverCountryCode] = useState<string>('')
  const [receiverStateNameCode, setReceiverStateNameCode] = useState<string>('')
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [orgAdminList, setOrgAdminList] = useState<any[]>([])
  const [orgUserList, setOrgUserList] = useState<any[]>([])
  const [orgAdminId, setOrgAdminId] = useState<any>({ id: null })
  const [orgUserId, setOrgUserId] = useState<any>({ id: null })
  const [dropdown1, setDropDown1] = useState<string>('')
  const [dropdown2, setDropDown2] = useState<string>('')
  const [dropdown3, setDropDown3] = useState<string>('')
  const [selectedOther, setSelectedOther] = useState<boolean>(false)
  const [eachFile, setEachFile] = useState<any>({
    files: null,
    _id: null,
    field: null
  })
  const [files, setFiles] = useState<any>({
    file1: null,
    file2: null,
    file3: null
  })

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const PayeeDetailToggle = () =>
    setPayeesdetailopen(!payeesdetailopen)

  const [payeeitem, setItem] = useState<PayeeRowType>({
    // For Company Details of SENDER
    sender_company_name: '',
    sender_registration_num: '',
    sender_phone_num: '',
    sender_country_of_incorporation: '',
    sender_address1: '',
    sender_address2: '',
    sender_com_state: '',
    sender_com_city: '',
    sender_post_code: '',
    relationship_with_receiver: '',
    sender_kyt_document: '',
    sender_filename: '',
    // For Company Details of RECEIVER
    receiver_type: '',
    receiver_company_name: '',
    receiver_registration_num: '',
    receiver_phone_num: '',
    receiver_country_of_incorporation: '',
    receiver_address1: '',
    receiver_address2: '',
    receiver_com_state: '',
    receiver_com_city: '',
    receiver_post_code: '',
    receiver_kyt_document: '',
    receiver_filename: '',
    // For Bank Details
    bank_name: '',
    bank_country: '',
    currency: '',
    bank_account_num: '',
    receiver_bank_name: '',
    bic_swift: '',
    intermediary_bank_swift_code: '',
    bank_ABA: '',
    intermediary_bank_name: '',
    id: 0,
    _id: '',
    status: '',
    isChecked: false,
    beneficiary_kyt_document: '',
    bank_filename: ''
  })

  const [query, setQuery] = useState<QueryType>({
    sender_company_name: '',
    receiver_company_name: '',
    bank_name: '',
    bank_account_num: '',
    receiver_bank_name: '',
    bank_country: '',
    currency: '',
    bic_swift: ''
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


  const [isexportavailable, setIsexportavailable] = useState<boolean>(true)

  const handleDialogToggle = () => setOpen(!open)
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const handleClickOpen = () => setConfirmationopen(true)
  const handleClose = () => setConfirmationopen(false)

  const {
    reset,
    control,
    setValue,
    setError,
    watch,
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

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    if (data.data.length == 0) {
      toast.error('THere are no data to export.')
      return
    }
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await exportPayees({ type: options[index], query: { ...query, bank_country: query.bank_country?.isoCode, currency: query.currency?._id } })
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

  const handleEditPermission = (row: PayeeRowType, openStatus = true) => {
    setOpen(openStatus)
    setItem(row)
    setUpdate(true)
    setValue('sender_company_name', row.sender_company_name)
    setValue('sender_registration_num', row.sender_registration_num)
    setValue('sender_phone_num', row.sender_phone_num)
    setValue('sender_country_of_incorporation', row.sender_country_of_incorporation)
    setValue('sender_address1', row.sender_address1)
    setValue('sender_address2', row.sender_address2)
    setValue('sender_com_state', row.sender_com_state)
    setValue('sender_com_city', row.sender_com_city)
    setValue('sender_post_code', row.sender_post_code)
    setValue('relationship_with_receiver', row.relationship_with_receiver)
    setValue('sender_kyt_document', row.sender_kyt_document)
    setValue('receiver_company_name', row.receiver_company_name)
    setValue('receiver_registration_num', row.receiver_registration_num)
    setValue('receiver_phone_num', row.receiver_phone_num)
    setValue('receiver_country_of_incorporation', row.receiver_country_of_incorporation)
    setValue('receiver_address1', row.receiver_address1)
    setValue('receiver_address2', row.receiver_address2)
    setValue('receiver_com_state', row.receiver_com_state)
    setValue('receiver_com_city', row.receiver_com_city)
    setValue('receiver_post_code', row.receiver_post_code)
    setValue('receiver_kyt_document', row.receiver_kyt_document)
    setValue('bank_name', row.bank_name)
    setValue('bank_account_num', row.bank_account_num)
    setValue('receiver_bank_name', row.receiver_bank_name)
    setValue('bank_country', row.bank_country)
    setValue('currency', row.currency?.id)
    setValue('bic_swift', row.bic_swift)
    setValue('intermediary_bank_swift_code', row.intermediary_bank_swift_code)
    setValue('bank_ABA', row.bank_ABA)
    setValue('intermediary_bank_name', row.intermediary_bank_name)
    setValue('beneficiary_kyt_document', row.beneficiary_kyt_document)
    setValue('sender_filename', row.sender_filename)
    setValue('receiver_filename', row.receiver_filename)
    setValue('bank_filename', row.bank_filename)
    setSenderCountryCode(row.sender_country_of_incorporation)
    setSenderStateNameCode(row.sender_com_state)
    setReceiverCountryCode(row.receiver_country_of_incorporation)
    setReceiverStateNameCode(row.receiver_com_state)
    setDropDown1(row.sender_kyt_document)
    setDropDown2(row.receiver_kyt_document)
    setDropDown3(row.beneficiary_kyt_document)
    !relationships.includes(row.relationship_with_receiver) ? setSelectedOther(true) : null
  }

  const handleDeletePermission = (row: PayeeRowType) => {
    handleClickOpen()
    setItem(row)
  }

  const handleFormSubmit = handleSubmit(
    data => {
      onSubmit(data)
    },
    errors => {
      console.log('Form validation errors:', errors)
    }
  )

  const onSubmit = async (data: PayeeData) => {
    if (data.receiver_type === 'individual') {
      data.receiver_registration_num = '';
      data.receiver_country_of_incorporation = '';
      data.receiver_com_state = '';
      data.receiver_com_city = '';
    }
    if (update) {
      const param: updatePayeesParams = {
        pagenation: paginationModel,
        payee: {
          ...data,
          _id: payeeitem._id,
        },
        query: {
          ...query,
          bank_country: query.bank_country?.isoCode,
          currency: query.currency?._id
        }
      }
      setLoading(true)
      const rdata = await editPayees(param)
      setLoading(false)
      if (rdata.status) {
        setData(rdata.data)
        toast.success('successfully updated.')
      }
      setDropDown1('')
      setDropDown2('')
      setDropDown3('')
      reset()
    } else {
      const formData: any = new FormData();
      if (isSuperAdmin(user?.permissionId._id)) {
        if (!orgAdminId.id) {
          toast.error('Select ORG')
          return
        } else {
          orgUserId.id ? formData.append('user', orgUserId.id._id) : formData.append('user', orgAdminId.id._id)
        }
      }
      const payee: any = { ...data }
      Object.keys(payee).map((key) => {
        formData.append(key, payee[key]);
        return key;
      });
      formData.append('page', paginationModel.page)
      formData.append('pageSize', paginationModel.pageSize)
      if (files.file1) {
        formData.append('files', files.file1)
        formData.append('file1', true)
      }
      if (files.file2) {
        formData.append('files', files.file2)
        formData.append('file2', true)
      }
      if (files.file3) {
        formData.append('files', files.file3)
        formData.append('file3', true)
      }
      setLoading(true)
      if (!files.file1 && !files.file2 && !files.file3) {
        const rdata = await cretePayeeWithoutFile(formData)
        setLoading(false)
        if (rdata.status) {
          toast.success('successfully created.')
          setData(rdata.data.data)
          setFiles({ ...files, file1: null, file2: null, file3: null })
          setDropDown1('')
          setDropDown2('')
          setDropDown3('')
          reset()
          resetSearch()
        }
      } else {
        const rdata = await createPayee(formData)
        setLoading(false)
        if (rdata.status) {
          toast.success('successfully created.')
          setData(rdata.data.data)
          setFiles({ ...files, file1: null, file2: null, file3: null })
          setDropDown1('')
          setDropDown2('')
          setDropDown3('')
          reset()
          resetSearch()
        }
      }

    }
    handleDialogToggle()
  }
  const uploadFile = useCallback(async () => {
    if (!eachFile.files) {
      return;
    }
    setLoading(true)
    const formData: any = new FormData();
    Object.keys(eachFile).map((key) => {
      formData.append(key, eachFile[key]);
      return key;
    });
    formData.append('page', paginationModel.page)
    formData.append('pageSize', paginationModel.pageSize)
    formData.append('files', eachFile)

    let searchQuery: any = {
      ...query,
      bank_country: query.bank_country?.isoCode,
      currency: query.currency?._id
    }
    Object.keys(searchQuery).map((key) => {
      formData.append(key, searchQuery[key]);
      return key;
    });
    const rdata = await uploadPayeeFile(formData)
    if (rdata.data.status) {
      setData(rdata.data.data)
      setEachFile({ ...eachFile, files: null, _id: null, field: null })
      toast.success('File uploaded successfully')
    }
    setLoading(false)
  }, [eachFile])

  useEffect(() => {
    uploadFile()
  }, [uploadFile])

  const onDeleteSubmit = async () => {
    handleClose()
    setLoading(true)
    const rdata = await delPayees({ _id: payeeitem._id, pagenation: paginationModel, query: { ...query, bank_country: query.bank_country?.isoCode, currency: query.currency?._id } })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    setLoading(false)
  }

  const defaultColumns: GridColDef[] = [
    // For Company Details of SENDER
    {
      flex: 0.25,
      field: 'sender_company_name',
      minWidth: 210,
      headerName: 'Sender Company Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.sender_company_name}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_registration_num',
      minWidth: 340,
      headerName: 'Sender Company Registration Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.sender_registration_num}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_phone_num',
      minWidth: 210,
      headerName: 'Sender Phone Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.sender_phone_num}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_country_of_incorporation',
      minWidth: 370,
      headerName: 'Sender Country Of Company Registration',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{Country.getCountryByCode(row.sender_country_of_incorporation)?.name}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_address1',
      minWidth: 210,
      headerName: 'Sender Address Line 1',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.sender_address1}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_address2',
      minWidth: 210,
      headerName: 'Sender Address Line 2',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.sender_address2}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_com_state',
      minWidth: 210,
      headerName: 'Sender Company State',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{State.getStateByCode(row.sender_com_state)?.name}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_com_city',
      minWidth: 200,
      headerName: 'Sender Company City',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.sender_com_city}</Typography>
    },
    {
      flex: 0.25,
      field: 'sender_post_code',
      minWidth: 180,
      headerName: 'Sender Post Code',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.sender_post_code}</Typography>
    },
    {
      flex: 0.25,
      field: 'relationship_with_receiver',
      minWidth: 250,
      headerName: 'Relationship With Receiver',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.relationship_with_receiver}</Typography>
    },
    // For Company Details of RECEIVER
    {
      flex: 0.25,
      field: 'receiver_company_name',
      minWidth: 220,
      headerName: 'Receiver Company Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.receiver_company_name}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_registration_num',
      minWidth: 360,
      headerName: 'Receiver Company Registration Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.receiver_registration_num}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_phone_num',
      minWidth: 220,
      headerName: 'Receiver Phone Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.receiver_phone_num}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_country_of_incorporation',
      minWidth: 380,
      headerName: 'Receiver Country Of Company Registration',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{Country.getCountryByCode(row.receiver_country_of_incorporation)?.name}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_address1',
      minWidth: 220,
      headerName: 'Receiver Address Line 1',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.receiver_address1}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_address2',
      minWidth: 220,
      headerName: 'Receiver Address Line 2',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.receiver_address2}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_com_state',
      minWidth: 220,
      headerName: 'Receiver Company State',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{State.getStateByCode(row.receiver_com_state)?.name}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_com_city',
      minWidth: 220,
      headerName: 'Receiver Company City',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.receiver_com_city}</Typography>
    },
    {
      flex: 0.25,
      field: 'receiver_post_code',
      minWidth: 190,
      headerName: 'Receiver Post Code',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.receiver_post_code}</Typography>
    },
    // For Bank Details
    {
      flex: 0.25,
      field: 'bank_name',
      minWidth: 350,
      headerName: 'Beneficiary Bank Account Holder Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.bank_name}</Typography>
    },
    {
      flex: 0.25,
      field: 'bank_account_num',
      minWidth: 310,
      headerName: 'Beneficiary Bank Account Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.bank_account_num}</Typography>
    },
    {
      flex: 0.25,
      field: 'bank_country',
      minWidth: 140,
      headerName: 'Bank Country',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{Country.getCountryByCode(row.bank_country)?.name}</Typography>
    },
    {
      flex: 0.25,
      field: 'currency',
      minWidth: 110,
      headerName: 'Currency',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.currency?.currency}</Typography>
    },
    {
      flex: 0.25,
      field: 'bic_swift',
      minWidth: 410,
      headerName: 'Receiving Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.bic_swift}</Typography>
    },
    {
      flex: 0.25,
      field: 'intermediary_bank_swift_code',
      minWidth: 440,
      headerName: 'Intermediary Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.intermediary_bank_swift_code}</Typography>
    },
    {
      flex: 0.25,
      field: 'bank_ABA',
      minWidth: 220,
      headerName: 'Intermediary Bank ABA',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.bank_ABA}</Typography>
    },
    {
      flex: 0.25,
      field: 'intermediary_bank_name',
      minWidth: 240,
      headerName: 'Intermediary Bank Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor: 'pointer' }} onClick={() => { PayeeDetailToggle(), setItem(row) }}>{row.intermediary_bank_name}</Typography>
    },

  ]

  const columns: GridColDef[] = [
    ...isSuperAdmin(user?.permissionId._id) ? [
      {
        flex: 0.15,
        minWidth: 100,
        sortable: false,
        field: 'actions',
        headerName: 'Actions',
        renderCell: ({ row }: CellType) => (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Tooltip placement='top' title='Edit Payee.'>
              <IconButton color='success' onClick={() => handleEditPermission(row)}>
                <Icon icon='tabler:edit' />
              </IconButton>
            </Tooltip>
            <Tooltip placement='top' title='Remove Payee.'>
              <IconButton color='error' onClick={() => handleDeletePermission(row)}>
                <Icon icon='tabler:trash' />
              </IconButton>
            </Tooltip>
          </Box>
        )
      },
      {
        flex: 0.15,
        minWidth: 130,
        sortable: false,
        field: 'status',
        headerName: 'Payee Status',
        renderCell: ({ row }: CellType) => (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Tooltip placement='top' title='Approved Or Pending Approval'>
              <FormControlLabel
                label=''
                control={<Switch checked={row.status == 'allow'} onChange={e => handleChangeStatus(e, row)} />}
              />
            </Tooltip>
          </Box>
        )
      }
    ] : [],
    ...defaultColumns,
    ...isSuperAdmin(user?.permissionId._id) ? [
      {
        flex: 0.15,
        minWidth: 130,
        sortable: false,
        field: 'uploads',
        headerName: 'Uploads',
        renderCell: ({ row }: CellType) => (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Tooltip placement='top' title='Upload Sender KYT Document'>
              <IconButton color='success' component='label'>
                <Icon icon='tabler:upload' />
                <VisuallyHiddenInput
                  type="file"
                  onChange={(event: any) => {
                    setEachFile({ ...eachFile, files: event.target.files[0], _id: row._id, field: 'sender_filename' })
                  }}
                />
              </IconButton>
            </Tooltip>
            <Tooltip placement='top' title='Upload Receiver KYT Document'>
              <IconButton color='success' component='label'>
                <Icon icon='tabler:upload' />
                <VisuallyHiddenInput
                  type="file"
                  onChange={(event: any) => {
                    setEachFile({ ...eachFile, files: event.target.files[0], _id: row._id, field: 'receiver_filename' })
                  }}
                />
              </IconButton>
            </Tooltip>
            <Tooltip placement='top' title='Upload Beneficiary KYT Document'>
              <IconButton color='success' component='label'>
                <Icon icon='tabler:upload' />
                <VisuallyHiddenInput
                  type="file"
                  onChange={(event: any) => {
                    setEachFile({ ...eachFile, files: event.target.files[0], _id: row._id, field: 'bank_filename' })
                  }}
                />
              </IconButton>
            </Tooltip>
          </Box>
        )
      },
    ] : [],
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'download',
      headerName: 'Downloads',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip placement='top' title='Download Sender KYT Document '>
            <IconButton color='info' onClick={() => { handleEditPermission(row, false), downloadFile('sender_filename') }}>
              <Icon icon='tabler:download' />
            </IconButton>
          </Tooltip>
          <Tooltip placement='top' title='Download Receiver KYT Document '>
            <IconButton color='info' onClick={() => { handleEditPermission(row, false), downloadFile('receiver_filename') }}>
              <Icon icon='tabler:download' />
            </IconButton>
          </Tooltip>
          <Tooltip placement='top' title='Download Beneficiary KYT Document '>
            <IconButton color='info' onClick={() => { handleEditPermission(row, false), downloadFile('bank_filename') }}>
              <Icon icon='tabler:download' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    },
  ]

  const handleChangeStatus = async (e: React.ChangeEvent<HTMLInputElement>, row: PayeeRowType) => {
    setLoading(true)
    const rdata = await changePayeesStatus({
      _id: row._id,
      pagenation: paginationModel,
      isChecked: e.target.checked,
      query
    })
    if (rdata.status) {
      setData(rdata.data)
      toast.success('successfully changed status')
    }
    setLoading(false)
  }

  const resetSearch = async () => {
    setLoading(true)
    setQuery({
      sender_company_name: '',
      receiver_company_name: '',
      bank_name: '',
      bank_account_num: '',
      receiver_bank_name: '',
      bank_country: '',
      currency: '',
      bic_swift: ''
    })
    setLoading(false)
  }

  const downloadFile = async (filetype: string) => {
    let fileURL = control._formValues[filetype]
    if (fileURL === '') return
    let a = window.document.createElement('a')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.href = `${apidomain}/${fileURL}`
    a.download = fileURL
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(fileURL);
  }

  const handleToggle = () => {
    setExportOpen(prevOpen => !prevOpen)
  }

  const getpayeesData = useCallback(async () => {
    setLoading(true)
    const rdata = await getPayeesByPagenation({ pagenation: paginationModel, query: { ...query, bank_country: query.bank_country?.isoCode, currency: query.currency?._id } })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel, query])

  useEffect(() => {
    getpayeesData()
  }, [getpayeesData])

  useEffect(() => {
    get_currencyList().then(cdata => {
      if (cdata.status) {
        setCurrencyList(cdata.data)
      }
    })
    get_org_users().then(cdata => {
      if (cdata.status) {
        setOrgAdminList(cdata.data)
      }
    })
  }, [])

  const init = useCallback(async () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 2000);
  }, [])

  const getOrgUsersWithOrgAdmin = useCallback(async () => {
    if (!orgAdminId.id?._id) {
      setOrgUserList([])
      setOrgUserId({ id: null })
      return
    }
    setLoading(true)
    const rdata = await get_org_members(orgAdminId.id._id)
    setLoading(false)
    setOrgUserId({ id: null })
    if (rdata.status) setOrgUserList(rdata.data)
  }, [orgAdminId])

  useEffect(() => {
    getOrgUsersWithOrgAdmin()
  }, [getOrgUsersWithOrgAdmin])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Transactions / Payees
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.sender_company_name}
                  fullWidth
                  name='sender_company_name'
                  placeholder='Sender Company Name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.receiver_company_name}
                  fullWidth
                  name='receiver_company_name'
                  placeholder='Receiver Company Name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.bank_name}
                  fullWidth
                  name='bank_name'
                  placeholder='Beneficiary Bank Account Holder Name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.bank_account_num}
                  fullWidth
                  name='bank_account_num'
                  placeholder='Beneficiary Bank Account Number'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.receiver_bank_name}
                  fullWidth
                  name='receiver_bank_name'
                  placeholder='Beneficiary Receiving Bank Name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  options={Country.getAllCountries()}
                  value={query.bank_country}
                  isOptionEqualToValue={(option, value) => option.name === value.name}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'bank_country', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option.name || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='All Country'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.isoCode} key={option.isoCode}>
                      <ListItemText primary={`${option.name}`} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  options={currencyList}
                  value={query.currency}
                  isOptionEqualToValue={(option, value) => option._id === value._id}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'currency', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option.label || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='All Currency'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option._id} key={option._id}>
                      <ListItemText primary={`${option.label}`} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onChange={handleInputVal}
                  value={query.bic_swift}
                  fullWidth
                  name='bic_swift'
                  placeholder='Receiving Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)'
                />
              </Grid>
            </Grid>
            <Box display='fex' justifyContent='space-between' alignItems='center' p={5} pb={3}>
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
                  disabled={isSuperAdmin(user?.permissionId._id) && orgAdminList.length == 0}
                  onClick={() => {
                    handleDialogToggle()
                    setUpdate(false)
                    setValue('currency', currencyList.find(currency => currency.label === "USD")._id)
                    // setValue('permissionId', customerPermisionId)
                    // setValue('orguser_id', user?._id as string)
                  }}
                >
                  Add Payee
                </Button>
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
              getRowId={(row) => row._id}
              // columns={isOrgnisationAdmin(user?.permissionId._id) ? columns : columns.splice(1, columns.length - 1)}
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

      {/* to add and edit payee */}
      <Dialog fullWidth maxWidth='sm' onClose={() => {
        handleDialogToggle();
        reset();
        setDropDown1('');
        setDropDown2('');
        setDropDown3('');
        setOrgAdminId({ id: null });
      }} open={open}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            {update ? 'Update' : 'Add New'} Payee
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
              maxWidth: 450,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <form onSubmit={handleFormSubmit}>
              {/* For selecting org and org_user */}
              {!update && isSuperAdmin(user?.permissionId._id) ? (
                <>
                  <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>Select The ORG And ORG-USER</Typography>
                  <CustomAutocomplete
                    sx={{ mb: 5 }}
                    autoHighlight
                    options={orgAdminList}
                    value={orgAdminId.id}
                    isOptionEqualToValue={(option, value) => option._id === value._id}
                    onChange={(e, data) => {
                      setOrgAdminId({ id: data })
                    }}
                    ListboxComponent={List}
                    getOptionLabel={option => option.username}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        placeholder='Select Organization'
                        label='Select Organization'
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option._id} key={option._id}>
                        <ListItemText primary={`${option.username}`} />
                      </ListItem>
                    )}
                  />
                  {orgUserList && orgUserList.length > 0 ? (
                    <CustomAutocomplete
                      sx={{ mb: 5 }}
                      autoHighlight
                      options={orgUserList}
                      value={orgUserId.id}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      onChange={(e, data) => {
                        setOrgUserId({ id: data })
                      }}
                      ListboxComponent={List}
                      getOptionLabel={option => option.username || ''}
                      renderInput={params => (
                        <CustomTextField
                          {...params}
                          placeholder='Select ORG-USER'
                          label='Select ORG-USER'
                        />
                      )}
                      renderOption={(props, option) => (
                        <ListItem {...props} value={option._id} key={option._id}>
                          <ListItemText primary={`${option.username}`} />
                        </ListItem>
                      )}
                    />
                    // <CustomTextField
                    //   select
                    //   fullWidth
                    //   sx={{ mb: 4 }}
                    //   label='Select ORG-USER'
                    //   onChange={(e) => setOrgUserId({ id: e.target.value })}
                    // // error={Boolean(errors.currency)}
                    // // {...(errors.currency && { helperText: errors.currency.message })}
                    // >
                    //   {orgUserList.map((orgUser: any, index: number) => (
                    //     <MenuItem key={index} value={orgUser._id}>
                    //       {orgUser.email}
                    //     </MenuItem>
                    //   ))}
                    // </CustomTextField>
                  ) : ''}
                </>
              ) : ''}

              {/* For Company Details of SENDER */}
              <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>Company Details of SENDER</Typography>
              <Controller
                name='sender_company_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Company Name'
                    onChange={onChange}
                    error={Boolean(errors.sender_company_name)}
                    {...(errors.sender_company_name && { helperText: errors.sender_company_name.message })}
                  />
                )}
              />
              <Controller
                name='sender_registration_num'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Company Registration Number'
                    onChange={onChange}
                    error={Boolean(errors.sender_registration_num)}
                    {...(errors.sender_registration_num && { helperText: errors.sender_registration_num.message })}
                  />
                )}
              />
              <Typography style={{ fontSize: '0.8125rem' }}>Phone Number</Typography>
              <Controller
                name='sender_phone_num'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomPhoneTextField
                    defaultCountry={'us'}
                    value={value}
                    label='Phone Number'
                    sx={{ width: '100%', marginBottom: 16 }}
                    handleOnChange={(phoneNumber: string) => {
                      onChange({ target: { value: phoneNumber } })
                    }}
                    error={Boolean(errors.sender_phone_num)}
                    {...(errors.sender_phone_num && { helperText: errors.sender_phone_num.message })}
                  />
                )}
              />
              <Controller
                name='sender_country_of_incorporation'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={value}
                    label='Country Of Company Registration'
                    onChange={(...eventsPrams) => {
                      setSenderCountryCode(eventsPrams[0].target.value)
                      onChange(...eventsPrams)
                    }}
                    error={Boolean(errors.sender_country_of_incorporation)}
                    {...(errors.sender_country_of_incorporation && { helperText: errors.sender_country_of_incorporation.message })}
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
                name='sender_address1'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Address Line1'
                    onChange={onChange}
                    error={Boolean(errors.sender_address1)}
                    {...(errors.sender_address1 && { helperText: errors.sender_address1.message })}
                  />
                )}
              />
              <Controller
                name='sender_address2'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Address Line2'
                    onChange={onChange}
                    error={Boolean(errors.sender_address2)}
                    {...(errors.sender_address2 && { helperText: errors.sender_address2.message })}
                  />
                )}
              />
              <Controller
                name='sender_com_state'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={value}
                    label='State'
                    onChange={(...eventsPrams) => {
                      setSenderStateNameCode(eventsPrams[0].target.value)
                      onChange(...eventsPrams)
                    }}
                    error={Boolean(errors.sender_com_state)}
                    {...(errors.sender_com_state && { helperText: errors.sender_com_state.message })}
                  >
                    {State.getStatesOfCountry(senderCountryCode).map((countryState: any) => (
                      <MenuItem key={countryState.name} value={countryState.isoCode}>
                        {countryState.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              {City.getCitiesOfState(senderCountryCode, senderStateNameCode).length ? (
                <Controller
                  name='sender_com_city'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      sx={{ mb: 4 }}
                      select
                      fullWidth
                      value={value}
                      label='City'
                      onChange={onChange}
                      error={Boolean(errors.sender_com_city)}
                      {...(errors.sender_com_city && { helperText: errors.sender_com_city.message })}
                    >
                      {City.getCitiesOfState(senderCountryCode, senderStateNameCode).map((countryCity: any) => (
                        <MenuItem key={countryCity.name} value={countryCity.name}>
                          {countryCity.name}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
              ) : null}
              <Controller
                name='sender_post_code'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Post Code'
                    onChange={onChange}
                    error={Boolean(errors.sender_post_code)}
                    {...(errors.sender_post_code && { helperText: errors.sender_post_code.message })}
                  />
                )}
              />
              <Controller
                name='relationship_with_receiver'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    select={!selectedOther}
                    sx={{ mb: 4 }}
                    label='Relationship with Receiver'
                    onChange={(e) => {
                      onChange(e),
                        // setValue('relationship_with_receiver', '')
                        e.target.value === "Other" ? setSelectedOther(true) : e.target.value === "" ? setSelectedOther(false) : null
                    }}
                    error={Boolean(errors.relationship_with_receiver)}
                    {...(errors.relationship_with_receiver && { helperText: errors.relationship_with_receiver.message })}
                  >
                    {relationships.map((relation: any, index: number) => (
                      <MenuItem key={index} value={relation}>
                        {relation}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              <Grid item display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                <Controller
                  name='sender_kyt_document'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      select
                      fullWidth
                      value={value}
                      sx={{ mb: 4, width: update ? '100%' : '50%' }}
                      label='SENDER KYT Document'
                      onChange={(e) => {
                        onChange(e),
                          setDropDown1(e.target.value);
                      }}
                      error={Boolean(errors.sender_kyt_document)}
                      {...(errors.sender_kyt_document && { helperText: errors.sender_kyt_document.message })}
                    >
                      {["Company MOA", "Company AOA", "Certificate Of Incorporation", "Trade License", "Bizfile from ACRA for Singapore Company"].map((documentName: any, index: number) => (
                        <MenuItem key={index} value={documentName}>
                          {documentName}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
                {!update ? (
                  <Tooltip placement={'top'} title={'Click here to Upload.'}>
                    <Button
                      component="label"
                      role={undefined}
                      variant="outlined"
                      disabled={dropdown1 === ""}
                      tabIndex={-1}
                      sx={{ height: '50%', width: '40%' }}
                      startIcon={<CloudUploadIcon />}
                    >
                      Non-Mandatory
                      <VisuallyHiddenInput
                        type="file"
                        onChange={(event: any) => {
                          setFiles({ ...files, file1: event.target.files[0] })
                        }}
                      />
                    </Button>
                  </Tooltip>
                ) : ''}

              </Grid>
              {files.file1 ? <Typography color='primary' display={'flex'} alignItems={'center'} justifyContent={'end'} sx={{ mt: -2 }}><InsertLinkIcon />&nbsp;{files.file1.name}</Typography> : ""}
              {/* For Company Details of RECEIVER */}
              <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>Company Details of RECEIVER</Typography>
              <Controller
                name='receiver_type'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    select
                    defaultValue='company'
                    sx={{ mb: 4 }}
                    label='Company Or Individual'
                    onChange={onChange}
                  >
                    <MenuItem value='company' key='company' selected>Company Details of RECEIVER</MenuItem>
                    <MenuItem value='individual' key='individual'>Individual Details of RECEIVER</MenuItem>
                  </CustomTextField>
                )}
              />
              <Controller
                name='receiver_company_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label={(watch('receiver_type') === 'company')?'Company Name': 'Individual Name'}
                    onChange={onChange}
                    error={Boolean(errors.receiver_company_name)}
                    {...(errors.receiver_company_name && { helperText: errors.receiver_company_name.message })}
                  />
                )}
              />
              {watch('receiver_type') === 'company' ? (
                <Controller
                  name='receiver_registration_num'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      fullWidth
                      value={value}
                      sx={{ mb: 4 }}
                      label='Company Registration Number'
                      onChange={onChange}
                      error={Boolean(errors.receiver_registration_num)}
                      {...(errors.receiver_registration_num && { helperText: errors.receiver_registration_num.message })}
                    />
                  )}
                />
              ) : ''}
              <Typography style={{ fontSize: '0.8125rem' }}>Phone Number</Typography>
              <Controller
                name='receiver_phone_num'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomPhoneTextField
                    defaultCountry={'us'}
                    value={value}
                    label='Phone Number'
                    sx={{ width: '100%', marginBottom: 16 }}
                    handleOnChange={(phoneNumber: string) => {
                      onChange({ target: { value: phoneNumber } })
                    }}
                    error={Boolean(errors.receiver_phone_num)}
                    {...(errors.receiver_phone_num && { helperText: errors.receiver_phone_num.message })}
                  />
                )}
              />
              {watch('receiver_type') === 'company' ? (
                <Controller
                  name='receiver_country_of_incorporation'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      sx={{ mb: 4 }}
                      select
                      fullWidth
                      value={value}
                      label='Country Of Company Registration'
                      onChange={(...eventsPrams) => {
                        setReceiverCountryCode(eventsPrams[0].target.value)
                        onChange(...eventsPrams)
                      }}
                      error={Boolean(errors.receiver_country_of_incorporation)}
                      {...(errors.receiver_country_of_incorporation && { helperText: errors.receiver_country_of_incorporation.message })}
                    >
                      {Country.getAllCountries().map((country_: any) => (
                        <MenuItem key={country_.name} value={country_.isoCode}>
                          {country_.name}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
              ) : ''}
              <Controller
                name='receiver_address1'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Address Line1'
                    onChange={onChange}
                    error={Boolean(errors.receiver_address1)}
                    {...(errors.receiver_address1 && { helperText: errors.receiver_address1.message })}
                  />
                )}
              />
              <Controller
                name='receiver_address2'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Address Line2'
                    onChange={onChange}
                    error={Boolean(errors.receiver_address2)}
                    {...(errors.receiver_address2 && { helperText: errors.receiver_address2.message })}
                  />
                )}
              />
              {watch('receiver_type') === 'company' ? (
                <Controller
                  name='receiver_com_state'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      sx={{ mb: 4 }}
                      select
                      fullWidth
                      value={value}
                      label='State'
                      onChange={(...eventsPrams) => {
                        setReceiverStateNameCode(eventsPrams[0].target.value)
                        onChange(...eventsPrams)
                      }}
                      error={Boolean(errors.receiver_com_state)}
                      {...(errors.receiver_com_state && { helperText: errors.receiver_com_state.message })}
                    >
                      {State.getStatesOfCountry(receiverCountryCode).map((countryState: any) => (
                        <MenuItem key={countryState.name} value={countryState.isoCode}>
                          {countryState.name}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
              ) : ''}
              {City.getCitiesOfState(receiverCountryCode, receiverStateNameCode).length ? (
                <Controller
                  name='receiver_com_city'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      sx={{ mb: 4 }}
                      select
                      fullWidth
                      value={value}
                      label='City'
                      onChange={onChange}
                      error={Boolean(errors.receiver_com_city)}
                      {...(errors.receiver_com_city && { helperText: errors.receiver_com_city.message })}
                    >
                      {City.getCitiesOfState(receiverCountryCode, receiverStateNameCode).map((countryCity: any) => (
                        <MenuItem key={countryCity.name} value={countryCity.name}>
                          {countryCity.name}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
              ) : null}
              <Controller
                name='receiver_post_code'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Post Code'
                    onChange={onChange}
                    error={Boolean(errors.receiver_post_code)}
                    {...(errors.receiver_post_code && { helperText: errors.receiver_post_code.message })}
                  />
                )}
              />
              <Grid item display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                <Controller
                  name='receiver_kyt_document'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      select
                      fullWidth
                      // defaultValue={update? value: currencyList.find(currency => currency.label === "USD")._id}
                      value={value}
                      sx={{ mb: 4, width: update ? '100%' : '50%' }}
                      label='RECEIVER KYT Document'
                      onChange={(e) => {
                        onChange(e),
                          setDropDown2(e.target.value);
                      }}
                      error={Boolean(errors.receiver_kyt_document)}
                      {...(errors.receiver_kyt_document && { helperText: errors.receiver_kyt_document.message })}
                    >
                      {["Company MOA", "Company AOA", "Certificate Of Incorporation", "Trade License", "Bizfile from ACRA for Singapore Company"].map((documentName: any, index: number) => (
                        <MenuItem key={index} value={documentName}>
                          {documentName}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
                {!update ? (
                  <Tooltip placement={'top'} title={'Click here to Upload.'}>
                    <Button
                      component="label"
                      role={undefined}
                      variant="outlined"
                      disabled={dropdown2 === ""}
                      tabIndex={-1}
                      sx={{ height: '50%', width: '40%' }}
                      startIcon={<CloudUploadIcon />}
                    >
                      Non-Mandatory
                      <VisuallyHiddenInput
                        type="file"
                        onChange={(event: any) => {
                          setFiles({ ...files, file2: event.target.files[0] })
                        }}
                      />
                    </Button>
                  </Tooltip>
                ) : ''}
              </Grid>
              {files.file2 ? <Typography color='primary' display={'flex'} alignItems={'center'} justifyContent={'end'} sx={{ mt: -2 }}><InsertLinkIcon />&nbsp;{files.file2.name}</Typography> : ""}
              {/* For Bank Details */}
              <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>Beneficiary Bank Details</Typography>
              <Controller
                name='bank_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Beneficiary Bank Account Holder Name'
                    onChange={onChange}
                    error={Boolean(errors.bank_name)}
                    {...(errors.bank_name && { helperText: errors.bank_name.message })}
                  />
                )}
              />
              <Controller
                name='bank_account_num'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Beneficiary Bank Account Number'
                    onChange={onChange}
                    error={Boolean(errors.bank_account_num)}
                    {...(errors.bank_account_num && { helperText: errors.bank_account_num.message })}
                  />
                )}
              />
              <Controller
                name='receiver_bank_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Beneficiary Receiving Bank Name'
                    onChange={onChange}
                    error={Boolean(errors.receiver_bank_name)}
                    {...(errors.receiver_bank_name && { helperText: errors.receiver_bank_name.message })}
                  />
                )}
              />
              <Controller
                name='bank_country'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={value}
                    label='Bank Country'
                    onChange={(...eventsPrams) => {
                      onChange(...eventsPrams)
                    }}
                    error={Boolean(errors.bank_country)}
                    {...(errors.bank_country && { helperText: errors.bank_country.message })}
                  >
                    {Country.getAllCountries().map((bankCountry: any) => (
                      <MenuItem key={bankCountry.name} value={bankCountry.isoCode}>
                        {bankCountry.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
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
                    defaultValue={update ? value : currencyList.find(currency => currency.label === "USD")._id}
                    // value={value}
                    sx={{ mb: 4 }}
                    label='Currency'
                    onChange={onChange}
                    error={Boolean(errors.currency)}
                    {...(errors.currency && { helperText: errors.currency.message })}
                  >
                    {currencyList.map((currency: any, index: number) => (
                      <MenuItem key={index} value={currency._id}>
                        {currency.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              <Controller
                name='bic_swift'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Receiving Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)'
                    onChange={onChange}
                    error={Boolean(errors.bic_swift)}
                    {...(errors.bic_swift && { helperText: errors.bic_swift.message })}
                  />
                )}
              />
              <Controller
                name='intermediary_bank_swift_code'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Intermediary Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)'
                    onChange={onChange}
                    // error={Boolean(errors.intermediary_bank_swift_code)}
                    // {...(errors.intermediary_bank_swift_code && { helperText: errors.intermediary_bank_swift_code.message })}
                  />
                )}
              />
              <Controller
                name='bank_ABA'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Intermediary Bank ABA'
                    onChange={onChange}
                    // error={Boolean(errors.bank_ABA)}
                    // {...(errors.bank_ABA && { helperText: errors.bank_ABA.message })}
                  />
                )}
              />
              <Controller
                name='intermediary_bank_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Intermediary Bank Name'
                    onChange={onChange}
                    // error={Boolean(errors.intermediary_bank_name)}
                    // {...(errors.intermediary_bank_name && { helperText: errors.intermediary_bank_name.message })}
                  />
                )}
              />
              <Grid item display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                <Controller
                  name='beneficiary_kyt_document'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      select
                      fullWidth
                      // defaultValue={update? value: currencyList.find(currency => currency.label === "USD")._id}
                      value={value}
                      sx={{ mb: 4, width: update ? '100%' : '50%' }}
                      label='BENEFICIARY KYT Document'
                      onChange={(e) => { onChange(e), setDropDown3(e.target.value) }}
                      // error={Boolean(errors.beneficiary_kyt_document)}
                      // {...(errors.beneficiary_kyt_document && { helperText: errors.beneficiary_kyt_document.message })}
                    >
                      {["Bank Letter for Customer Account", "Bank Statement"].map((documentName: any, index: number) => (
                        <MenuItem key={index} value={documentName}>
                          {documentName}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
                {!update ? (
                  <Tooltip placement={'top'} title={'Click here to Upload.'}>
                    <Button
                      component="label"
                      role={undefined}
                      variant="outlined"
                      disabled={dropdown3 === ""}
                      tabIndex={-1}
                      sx={{ height: '50%', width: '40%' }}
                      startIcon={<CloudUploadIcon />}
                    >
                      Non-Mandatory
                      <VisuallyHiddenInput
                        type="file"
                        onChange={(event: any) => {
                          setFiles({ ...files, file3: event.target.files[0] })
                        }}
                      />
                    </Button>
                  </Tooltip>
                ) : ''}
              </Grid>
              {files.file3 ? <Typography color='primary' display={'flex'} alignItems={'center'} justifyContent={'end'} sx={{ mt: -2 }}><InsertLinkIcon />&nbsp;{files.file3.name}</Typography> : ""}
              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update payee' : 'Create payee'}
                </Button>
                <Button
                  type='reset'
                  variant='tonal'
                  color='secondary'
                  onClick={() => {
                    handleDialogToggle()
                    reset()
                    setDropDown1('')
                    setDropDown2('')
                    setDropDown3('')
                    setOrgAdminId({ id: null })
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
        open={payeesdetailopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        maxWidth='xs'
        fullWidth
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            PayeeDetailToggle()
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Payee Details</DialogTitle>
        <DialogContent>
          <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>Company Details of SENDER</Typography>
          <CustomTextField fullWidth value={payeeitem.sender_company_name} sx={{ mb: 4 }} label='Company Name' disabled />
          <CustomTextField fullWidth value={payeeitem.sender_registration_num} sx={{ mb: 4 }} label='Company Registration Number' disabled />
          <CustomTextField fullWidth value={payeeitem.sender_phone_num} sx={{ mb: 4 }} label='Phone Number' disabled />
          <CustomTextField fullWidth value={Country.getCountryByCode(payeeitem.sender_country_of_incorporation)?.name} sx={{ mb: 4 }} label='Country Of Company Registration' disabled />
          <CustomTextField fullWidth value={payeeitem.sender_address1} sx={{ mb: 4 }} label='Address Line1' disabled />
          <CustomTextField fullWidth value={payeeitem.sender_address2} sx={{ mb: 4 }} label='Address Line2' disabled />
          <CustomTextField fullWidth value={State.getStateByCode(payeeitem.sender_com_state)?.name} sx={{ mb: 4 }} label='State' disabled />
          <CustomTextField fullWidth value={payeeitem.sender_com_city} sx={{ mb: 4 }} label='City' disabled />
          <CustomTextField fullWidth value={payeeitem.sender_post_code} sx={{ mb: 4 }} label='Post Code' disabled />
          <CustomTextField fullWidth value={payeeitem.relationship_with_receiver} sx={{ mb: 4 }} label='Relationship with Receiver' disabled />
          <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>Company Details of RECEIVER</Typography>
          <CustomTextField fullWidth value={payeeitem.receiver_company_name} sx={{ mb: 4 }} label='Company Name' disabled />
          <CustomTextField fullWidth value={payeeitem.receiver_registration_num} sx={{ mb: 4 }} label='Company Registration Number' disabled />
          <CustomTextField fullWidth value={payeeitem.receiver_phone_num} sx={{ mb: 4 }} label='Phone Number' disabled />
          <CustomTextField fullWidth value={Country.getCountryByCode(payeeitem.receiver_country_of_incorporation)?.name} sx={{ mb: 4 }} label='Country Of Company Registration' disabled />
          <CustomTextField fullWidth value={payeeitem.receiver_address1} sx={{ mb: 4 }} label='Address Line1' disabled />
          <CustomTextField fullWidth value={payeeitem.receiver_address2} sx={{ mb: 4 }} label='Address Line2' disabled />
          <CustomTextField fullWidth value={State.getStateByCode(payeeitem.receiver_com_state)?.name} sx={{ mb: 4 }} label='State' disabled />
          <CustomTextField fullWidth value={payeeitem.receiver_com_city} sx={{ mb: 4 }} label='City' disabled />
          <CustomTextField fullWidth value={payeeitem.receiver_post_code} sx={{ mb: 4 }} label='Post Code' disabled />
          <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>Beneficiary Bank Details</Typography>
          <CustomTextField fullWidth value={payeeitem.bank_name} sx={{ mb: 4 }} label='Beneficiary Bank Account Holder Name' disabled />
          <CustomTextField fullWidth value={payeeitem.bank_account_num} sx={{ mb: 4 }} label='Beneficiary Bank Account Number' disabled />
          <CustomTextField fullWidth value={payeeitem.receiver_bank_name} sx={{ mb: 4 }} label='Beneficiary Receiving Bank Name' disabled />
          <CustomTextField fullWidth value={Country.getCountryByCode(payeeitem.bank_country)?.name} sx={{ mb: 4 }} label='Bank Country' disabled />
          <CustomTextField fullWidth value={payeeitem.currency?.currency} sx={{ mb: 4 }} label='Currency' disabled />
          <CustomTextField fullWidth value={payeeitem.bic_swift} sx={{ mb: 4 }} label='Receiving Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)' disabled />
          <CustomTextField fullWidth value={payeeitem.intermediary_bank_swift_code} sx={{ mb: 4 }} label='Intermediary Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)' disabled />
          <CustomTextField fullWidth value={payeeitem.bank_ABA} sx={{ mb: 4 }} label='Intermediary Bank ABA' disabled />
          <CustomTextField fullWidth value={payeeitem.intermediary_bank_name} sx={{ mb: 4 }} label='Intermediary Bank Name' disabled />
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='success' onClick={() => clipboard.copy(`
            Company Details of SENDER
            Sender Company Name:${payeeitem.sender_company_name}
            Company Registration Number:${payeeitem.sender_registration_num}
            Sender Phone Number:${payeeitem.sender_phone_num}
            Country Of Company Registration:${payeeitem.sender_country_of_incorporation}
            Sender Address Line1:${payeeitem.sender_address1}
            Sender Address Line2:${payeeitem.sender_address2}
            Sender State:${payeeitem.sender_com_state}
            Sender City:${payeeitem.sender_com_city}
            Sender Post Code:${payeeitem.sender_post_code}
            Relationship With Receiver:${payeeitem.relationship_with_receiver}
            Company Details of RECEIVER 
            Receiver Company Name:${payeeitem.receiver_company_name}
            Receiver Registration Number:${payeeitem.receiver_registration_num}
            Receiver Phone Number:${payeeitem.receiver_phone_num}
            Receiver Country Of Company Registration:${Country.getCountryByCode(payeeitem.receiver_country_of_incorporation)?.name}
            Receiver Address Line 1:${payeeitem.receiver_address1}
            Receiver Address Line 2:${payeeitem.receiver_address2}
            Receiver Company State:${State.getStateByCode(payeeitem.receiver_com_state)?.name}
            Receiver Company City:${payeeitem.receiver_com_city}
            Receiver Post Code:${payeeitem.receiver_post_code}
            Beneficiary Bank Details
            Beneficiary Bank Account Holder Name:${payeeitem.bank_name}
            Beneficiary Bank Account Number:${payeeitem.bank_account_num}
            Beneficiary Receiving Bank Name:${payeeitem.receiver_bank_name}
            Bank Country:${Country.getCountryByCode(payeeitem.bank_country)?.name}
            Currency:${payeeitem.currency?.currency}
            Receiving Bank Code(SWIFT, IBAN, ACH, IFSC, BSB):${payeeitem.bic_swift}
            Intermediary Bank Code(SWIFT, IBAN, ACH, IFSC, BSB):${payeeitem.intermediary_bank_swift_code}
            Intermediary Bank ABA:${payeeitem.bank_ABA}
            Intermediary Bank Name:${payeeitem.intermediary_bank_name}
            `)}>
            Copy
          </Button>
          <Button color='error' onClick={PayeeDetailToggle}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default Payees