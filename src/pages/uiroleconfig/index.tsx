import React, { forwardRef, ReactElement, Ref, SyntheticEvent, useContext, useEffect, useRef, useState } from 'react'
import {
  Box,
  Card,
  Grid,
  IconButton,
  Typography,
  MenuItem,
  ButtonGroup,
  Button,
  Popper,
  Grow,
  Paper,
  ClickAwayListener,
  MenuList,
  ListItem,
  ListItemText,
  List,
  Stack,
  Dialog,
  DialogContent,
  styled
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import PageHeader from 'src/@core/components/page-header'
import Icon from 'src/@core/components/icon'
import { LoadingContext } from 'src/context/LoadingContext'
import {
  allget_permission,
  exportRoleInfo,
  get_allusers,
  getAvailableDownload,
  getuiroleconfig,
  setuiroleconfig
} from 'src/_api'
import {
  accountstatement,
  BpayInfo,
  CustomersAddBTN,
  organizationprice,
  productbtndownload,
  mss_aggrement,
  remittance,
  payService,
  payouttrx,
  apiAnalysis,
  kyc,
  UIRole,
  whitelist,
  apidomain,
  // client_iban_addaccount,
  vaults_va_addaccount,
  IBAN_ass,
  client_iban_export,
  vaults_va_export,
  accountstatement_editaction,
  accountstatementLedger,
  cross_border_bank_addaccount,
  cross_border_bank_export,
  customer_detail_export,
  admin_manage_export,
  accountstatementpobo_export,
  accountstatementpobo_addaccount,
  accountstatementLedger_dashboard,
  clientaccountstatement_export,
  org_profiles_addaccount,
  org_profiles_export,
  customer_vaults_va_addaccount,
  own_vaults_va_addaccount
} from 'src/configs'
import Link from 'next/link'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import Fade, { FadeProps } from '@mui/material/Fade'
import { IconButtonProps } from '@mui/material/IconButton'
import toast from 'react-hot-toast'

// ** Third Party Imports
interface UserItemProps {
  email: string
  _id: string
}

interface CellType {
  row: UIroleRowType
}

const CustomCloseButton = styled(IconButton)<IconButtonProps>(({ theme }) => ({
  top: 0,
  right: 0,
  color: 'grey.500',
  position: 'absolute',
  boxShadow: theme.shadows[2],
  transform: 'translate(10px, -10px)',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: `${theme.palette.background.paper} !important`,
  transition: 'transform 0.25s ease-in-out, box-shadow 0.25s ease-in-out',
  '&:hover': {
    transform: 'translate(7px, -5px)'
  }
}))

const Transition = forwardRef(function Transition(
  props: FadeProps & { children?: ReactElement<any, any> },
  ref: Ref<unknown>
) {
  return <Fade ref={ref} {...props} />
})

const exportBtnName: any = {
  productbtn: { label: 'Product Info Wallet BTN Download Permission', url: '/support/help/ProducInfo' },
  vaults_va_export: { label: 'EXPORT in VAULTS-VA', url: '/Vaults-VA' },
  client_iban_export: { label: 'EXPORT in Customer International Bank Account Number', url: '/ClientIBAN' },
  accountstatement: { label: 'Account statement', url: '/accounts/statements' },
  accountstatement_editaction: { label: 'Account statement ADD OR EDIT', url: '/accounts/statements' },
  organizationprice: { label: 'Organization Price', url: '/ornization/price' },
  CustomersAddBTN: { label: 'Customers / New Customers', url: '/customer/details/' },
  BpayInfo: { label: 'Business Payment Infomation', url: '/businessptinfo' },
  mss_aggrement: { label: 'MSA/ Aggrements', url: '/mss/aggrement' },
  remittance: { label: 'Manual Remittance', url: '/payout/remittance' },
  payService: { label: 'Payment Service Provider', url: '/pay-service-provider' },
  apiAnalysis: { label: 'API Analysis', url: 'API-Analysis' },
  payouttrx: { label: 'Payouttrx', url: '/payouttrx' },
  kyc: { label: 'KYC/KYB', url: '/kycmanager' },
  UIRole: { label: 'UI Role Management', url: '/uiroleconfig' },
  whitelist: { label: 'White List', url: '/security/whitelist' },
  vaults_va_addaccount: { label: 'ADD OR EDIT in VAULTS-VA', url: '/Vaults-VA/' },
  // client_iban_addaccount: { label: 'ADD OR EDIT in Customer International Bank Account Number', url: '/ClientIBAN' },
  IBAN_ass: { label: 'Client User IBAN Association', url: '/client_user_IBAN_virtual_account' },
  accountstatementLedger: { label: 'Account Statement Ledger', url: '/accounts/accountLedger' },
  cross_border_bank_addaccount: { label: 'Cross Border Bank Account Add', url: '/accounts/crossborderbank/' },
  cross_border_bank_export: { label: 'Cross Border Bank Account Export', url: '/accounts/crossborderbank/' },
  customer_detail_export: { label: 'Customer Detail Export', url: '/customer/details/' },
  admin_manage_export: { label: 'Admin User Manage Export', url: '/user_manage/' },
  accountstatementpobo_export: { label: 'Account Statement POBO Add', url: '/accounts/pobo/' },
  accountstatementpobo_addaccount: { label: 'Account Statement POBO Export', url: '/accounts/pobo/' },
  accountstatementLedger_dashboard: { label: 'Account Statement Ledger Dashboard', url: '/accounts/accountLedger/' },
  clientaccountstatement_export: { label: 'Client Account Statement Ledger', url: '/accounts/clientLedger/' },
  org_profiles_export: { label: 'Organisation Profile Export', url: '/organization/profile/profile' },
  org_profiles_addaccount: { label: 'Organisation Profile Create Button', url: '/organization/profile/profile' },
  customer_vaults_va_addaccount: { label: 'Customer Va Accounts', url: '/vaccounts/customeraccounts' },
  own_vaults_va_addaccount: { label: 'Own Va Accounts', url: '/vaccounts/ownaccounts' },
  
  
}
const UIRoleConfig = () => {
  const theme = useTheme()
  const { setLoading } = useContext(LoadingContext)
  // const [roles, setRoles] = useState<any>({})
  const [customerList, setCustomerList] = useState<any[]>([])

  // ** Var

  const handleClick = (index: number) => {
    let item_ = Object.assign({}, item)
    item_.users.splice(index, 1)
    setItem(item_)
  }

  const add = () => {
    if (useritem) {
      if (item.users.findIndex((obj: any) => obj._id === useritem._id) === -1) {
        let item_ = Object.assign({}, item)
        item_.users.push(useritem)
        setItem(item_)
      }
    }
  }

  //export
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [show, setShow] = useState<boolean>(false)
  const [item, setItem] = useState<any>(null)
  const [useritem, setUseritem] = useState<any>(null)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const sending: any = JSON.parse(JSON.stringify(data))
    data.map((row: any, index: number) => {
      sending[index].users = row.users
        .map((val: string) => customerList.find((permission: UserItemProps) => permission._id == val)?.email)
        .toString()
    })
    const rdata = await exportRoleInfo(options[index], sending)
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

  const [data, setData] = useState<UIroleRowType[]>([])
  const columns: GridColDef[] = [
    {
      flex: 0.3,
      field: 'Users',
      minWidth: 300,
      headerName: 'Users Enabled for the Export',
      renderCell: ({ row }: CellType) => (
        <Button
          size='small'
          variant='outlined'
          onClick={() => {
            setItem(row)
            setShow(true)
          }}
        >
          Select User for Access
        </Button>
      )
    },
    // {
    //   flex: 0.15,
    //   minWidth: 150,
    //   sortable: false,
    //   field: 'actions',
    //   headerName: 'Actions',
    //   renderCell: ({ row }: CellType) => {
    //     return (
    //       <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //         <Button size='small' variant='outlined' onClick={() => onsave(row.keyName)}>
    //           Save
    //           <Icon icon='tabler:check' />
    //         </Button>
    //       </Box>
    //     )
    //   }
    // },
    {
      flex: 0.3,
      field: 'menuUrl',
      minWidth: 300,
      headerName: 'Side Menu Bar URL',
      renderCell: ({ row }: CellType) => (
        <Link style={{ color: '#8e90a5', fontSize: '15px' }} href={row.menuUrl ?? '/'}>
          {row.menuUrl}
        </Link>
      )
    },
    {
      flex: 0.3,
      field: 'exportablePageName',
      minWidth: 300,
      headerName: 'Export Button Name'
    },
    // {
    //   flex: 0.3,
    //   field: 'roles',
    //   minWidth: 500,
    //   headerName: 'Roles Enabled for the Export',
    //   renderCell: ({ row }: CellType) => (
    //     <CustomTextField
    //       select
    //       fullWidth
    //       id='select-multiple-default'
    //       SelectProps={{
    //         MenuProps,
    //         multiple: true,
    //         value: row.roles,
    //         onChange: e => handleChange(e, row.keyName)
    //       }}
    //     >
    //       {permissions.map((item: roleItemProps) => (
    //         <MenuItem key={item.value} value={item.value}>
    //           {item.label}
    //         </MenuItem>
    //       ))}
    //     </CustomTextField>
    //   )
    // },

    {
      flex: 0.3,
      field: 'createdAt',
      minWidth: 300,
      headerName: 'Role Modified At',
      renderCell: ({ row }: CellType) => row.createdAt.split('T')[0]
    }
  ]

  const onsave = async () => {
    let role: any = {}
    for (let i = 0; i < item.users.length; i++) {
      role[item.users[i]._id] = true
    }
    setShow(false)
    setLoading(true)
    const rdata = await setuiroleconfig({ type: item.keyName, value: role })
    setLoading(false)
    if (rdata.status) {
      toast.success('Save successfully')
      init()
    } else {
      toast.error('Save failed')
    }
  }

  const init = async () => {
    setLoading(true)
    // const rdata = await allget_permission()
    // if (rdata.status) {
    //   setPermissions(rdata.data)
    // }

    const udata = await get_allusers()
    if (udata.status) {
      setCustomerList(udata.data)
    }

    //to retrieve role key names.
    const cmsdata = await getuiroleconfig([
      productbtndownload,
      client_iban_export,
      vaults_va_export,
      accountstatement,
      CustomersAddBTN,
      organizationprice,
      BpayInfo,
      mss_aggrement,
      remittance,
      payService,
      payouttrx,
      apiAnalysis,
      kyc,
      UIRole,
      whitelist,
      // client_iban_addaccount,
      vaults_va_addaccount,
      IBAN_ass,
      accountstatement_editaction,
      accountstatementLedger,
      cross_border_bank_export,
      cross_border_bank_addaccount,
      customer_detail_export,
      admin_manage_export,
      accountstatementLedger_dashboard,
      accountstatementpobo_addaccount,
      accountstatementpobo_export,
      clientaccountstatement_export,
      org_profiles_addaccount,
      org_profiles_export,
      customer_vaults_va_addaccount,
      own_vaults_va_addaccount
    ])
    if (cmsdata.status) {
      let roles_: any = {}
      let tableRows: UIroleRowType[] = []
      //formatting data to dropdown options.
      let id: number = 0
      let tmpData: any = { ...exportBtnName }
      for (let i in cmsdata.data) {
        let rows: string[] = []
        let role_ = cmsdata.data[i]
        for (let key in role_.value) {
          if (role_.value[key]) {
            let select: any = udata.data.find((obj: any) => obj._id === key)
            if (select) {
              rows.push(select)
            }
          }
        }
        tableRows.push({
          id,
          users: rows,
          menuUrl: exportBtnName[role_.type]?.url,
          exportablePageName: exportBtnName[role_.type]?.label,
          createdAt: cmsdata.data[i].createdAt,
          keyName: role_.type
        })
        delete tmpData[role_.type]
        roles_[role_.type] = rows
        id++
      }
      for (let keyName in tmpData) {
        tableRows.push({
          id: ++id,
          users: [],
          menuUrl: exportBtnName[keyName]?.url,
          exportablePageName: exportBtnName[keyName]?.label,
          createdAt: '',
          keyName
        })
      }
      setData(tableRows)
      // setRoles(roles_)
    }
    setLoading(false)
  }

  useEffect(() => {
    init()
    getAvailableDownload(UIRole).then(rdata_ => {
      if (rdata_.status && rdata_.data) {
        setIsexportavailable(true)
      }
    })
  }, [])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                UI Role Configurations
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box p={5}>
              {isexportavailable ? (
                <ButtonGroup variant='contained' ref={anchorRef} aria-label='split button'>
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
            </Box>
            <DataGrid autoHeight rows={data} columns={columns} disableRowSelectionOnClick hideFooterPagination={true} />
          </Card>
        </Grid>
        <Dialog
          fullWidth
          open={show}
          maxWidth='md'
          scroll='body'
          onClose={() => setShow(false)}
          TransitionComponent={Transition}
          onBackdropClick={() => setShow(false)}
          sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
        >
          <DialogContent
            sx={{
              px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
              py: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
            }}
          >
            <CustomCloseButton onClick={() => setShow(false)}>
              <Icon icon='tabler:x' fontSize='1.25rem' />
            </CustomCloseButton>
            <Box sx={{ mb: 4, textAlign: 'center' }}>
              <Typography variant='h3' sx={{ mb: 3 }}>
                Users Mapping
              </Typography>
            </Box>
            <Box>
              <Grid display={'flex'} flexDirection={'row'} justifyContent={'space-between'} container>
                <Grid item md={9}>
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='Email'
                    options={customerList}
                    value={useritem}
                    // multiple
                    // name='user_id'
                    isOptionEqualToValue={(option, value) => option._id === value._id}
                    onChange={(e, data) => {
                      setUseritem(data)
                    }}
                    ListboxComponent={List}
                    getOptionLabel={option => option.email || ''}
                    renderInput={params => <CustomTextField {...params} label='Email' placeholder='Email...' />}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option._id} key={option._id}>
                        <ListItemText primary={option.email} />
                      </ListItem>
                    )}
                  />
                </Grid>
                <Grid item md={3} padding={'1rem'} display={'flex'} justifyContent={'center'} alignItems={'center'}>
                  <Button onClick={add} size='small' sx={{ textTransform: 'capitalize' }}>
                    Add
                  </Button>
                </Grid>
              </Grid>
            </Box>

            <List
              dense
              sx={{
                mb: 3,
                '& .MuiListItemText-primary': {
                  ...theme.typography.body1,
                  fontWeight: 500,
                  color: 'text.secondary'
                },
                '& .MuiListItemText-secondary': {
                  ...theme.typography.body1,
                  fontWeight: 500,
                  color: 'text.disabled'
                }
              }}
            >
              {item?.users.map((member: any, index: number) => {
                return (
                  <ListItem key={'test'} sx={{ px: 0, py: 2, display: 'flex', flexWrap: 'wrap' }}>
                    <ListItemText sx={{ m: 0 }} primary={member.email} secondary={member.username} />
                    <Button
                      color='secondary'
                      aria-haspopup='true'
                      onClick={() => handleClick(index)}
                      sx={{ textTransform: 'capitalize' }}
                      aria-controls='modal-share-examples'
                    >
                      {'REMOVE'}
                    </Button>
                  </ListItem>
                )
              })}
            </List>
            <Box
              sx={{
                rowGap: 2,
                columnGap: 4,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
              onClick={onsave}
            >
              <Button variant='contained'>Save</Button>
            </Box>
          </DialogContent>
        </Dialog>
      </Grid>
    </>
  )
}

export default UIRoleConfig
