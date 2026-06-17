// ** React Imports
import React, { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import {
  Box,
  Card,
  Grid,
  Typography,
  MenuItem,
  Stack,
  Button,
  DialogTitle,
  Dialog,
  DialogContent,
  DialogActions,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Pagination,
  CardHeader,
  CardContent
} from '@mui/material'
import SumsubWebSdk from '@sumsub/websdk-react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

// ** Icon Imports

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { LoadingContext } from 'src/context/LoadingContext'
// ** API Imports
import {
  get_orckyclist,
  get_orgusersKYC,
  uploadOrgKYC,
  get_org_kyc_token,
  get_org_users,
  update_orgkycstatus,
  update_orgkyccompletestatus,
  send_email_to_customer
} from 'src/_api'
import { apidomain, isOrgnisationAdmin, isSuperAdmin, KYCSTATUSType, KYCSTATUSType_default, Sumsub_KYC } from 'src/configs'
import { ThemeColor } from 'src/@core/layouts/types'
import FileUploaderRestrictions from './uploadComponent/uploadcomponent'
import CustomChip from 'src/@core/components/mui/chip'
import { UserRowType } from 'src/types/apps/userTypes'

import toast from 'react-hot-toast'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { useAuth } from 'src/hooks/useAuth'
let fileURL = ''

interface StatusType {
  [key: string]: ThemeColor
}

const statusOBJ: StatusType = {
  Approved: 'success',
  'In Progress': 'info',
  Resubmit: 'error',
  Reset: 'error',
  'Postpone Evaluation': 'info'
}

interface CellType {
  row: UserRowType
}

const OrgKYCManage = () => {
  // ** State
  const { user } = useAuth()
  const { setLoading } = useContext(LoadingContext)
  const [data, setData] = useState<any>({})
  const [users, setUsers] = useState<any[]>([])
  const [selectedUser, setSelectedUser] = useState<any>()
  const [query, setQuery] = useState<{ email: string; status: string }>({
    email: '',
    status: 'all'
  })
  const [accessToken, setAccessToken] = useState<string>('')
  const [modelKeyName, setModelKeyName] = useState<string>('')

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [profiledata, setprofileData] = useState<any[]>([])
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

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      field: 'id',
      minWidth: 100,
      headerName: 'Org Id ',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.id)}</Typography>
    },

    {
      flex: 0.25,
      field: 'username',
      minWidth: 230,
      headerName: 'Organization name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.username}</Typography>
    },
    {
      flex: 0.25,
      field: 'email',
      minWidth: 200,
      headerName: 'email',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.email}</Typography>
    },
    // {
    //   flex: 0.25,
    //   field: 'createdby',
    //   minWidth: 200,
    //   headerName: 'createdby',
    //   renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.createdby}</Typography>
    // },
    {
      flex: 0.25,
      field: 'role',
      minWidth: 200,
      headerName: 'Status',
      renderCell: ({ row }: CellType) => {
        return isSuperAdmin(user?.permissionId._id) ? (
          <CustomTextField
            select
            value={row.is_kyc_completed == true ? 1 : 0}
            onChange={e => handleKycCompleteStatus(e.target.value, row._id)}
          >
            <MenuItem value={1} key={0}>
              Approved
            </MenuItem>
            <MenuItem value={0} key={1}>
              Not Approved
            </MenuItem>
          </CustomTextField>
        ) : (
          <CustomChip
            rounded
            skin='light'
            size='small'
            label={`${row.is_kyc_completed ? 'Approved' : 'Not Approved'}`}
            color={row.is_kyc_completed ? 'success' : 'error'}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
          />
        )
      }
    },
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

  const download = async () => {
    if (fileURL === '') return
    let a = window.document.createElement('a')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.href = `${apidomain}/${fileURL}`
    let e: any = window.document.createEvent('MouseEvents')
    e.initMouseEvent('click', true, true)
    a.dispatchEvent(e)
    fileURL = ''
  }

  const handleInput = (e: any) => {
    const selecteduser = users.filter((item: any) => item.email == e.target.value)[0]
    setSelectedUser(selecteduser)
    setQuery({ ...query, [e.target.name]: e.target.value })
  }

  const handleKycStatus = async (status: string, field: string) => {
    setLoading(true)
    const rdata = await update_orgkycstatus({ status, field, userEmail: query.email })
    setLoading(false)

    if (rdata.status) {
      getData()
    }
  }

  const handleSumsubopen = async (keyName: string) => {
    if (Sumsub_KYC.includes(keyName)) {
      await getSumsubAccessToken(keyName)
    }
    setSumsubOpen(true)
  }

  const handleKycCompleteStatus = async (status: string, id: string) => {
    setLoading(true)
    const rdata = await update_orgkyccompletestatus({ status: parseInt(status), id })
    setLoading(false)

    if (rdata.status) {
      setSelectedUser((prevData: any) => {
        return {
          ...prevData,
          is_kyc_completed: Boolean(parseInt(status))
        }
      })
      await getData()
    }
    toast.success('Status updated successfully')
  }

  const handleUploading = async () => {
    if (!file || !file?.length || query.email === '' || modelKeyName === '') return
    let param: any = new FormData()
    param.append('file', file[0])
    param.append('modelKeyName', modelKeyName)
    param.append('_id', users.find((item: any) => item.email === query.email)?._id)
    param.append('email', query.email)
    setLoading(true)
    uploadOrgKYC(param)
      .then(result => {
        if (result.status) {
          toast.success('Successfully uploaded.')
          getData()
          setFile([])
          setOpen(false)
        }
      })
      .catch(err => {
        toast.error('Failed to upload.')
      })
    setLoading(false)
  }

  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [sumsubOpen, setSumsubOpen] = useState<boolean>(false)

  const [file, setFile] = useState<File[]>([])

  const getData = async () => {
    if (query.email === '') {
      return
    }
    setLoading(true)
    const rdata = await get_orckyclist({ query: query })

    const profileData = await get_org_users()
    setLoading(false)

    if (rdata.status) {
      const rowdata = rdata.data.data
      const groupedByStep = Object.keys(rowdata).reduce((acc: any, key) => {
        const step = rowdata[key]?.step ?? 'ext'
        if (!acc[step]) {
          acc[step] = {}
        }
        acc[step][key] = rowdata[key]
        return acc
      }, {})

      setData(groupedByStep)
    }
    if (profileData.status) {
      setprofileData(profileData.data)
    }
  }

  const getSumsubAccessToken = async (keyName?: string) => {
    if (query.email === '') {
      return
    }
    const userid = users.filter((item: any) => item.email == query.email)[0]._id
    const token_payload = keyName ? userid + keyName : userid
    setLoading(true)
    const rdata = await get_org_kyc_token(token_payload)
    setLoading(false)
    if (rdata.data) {
      setAccessToken(rdata.data)
    }
  }

  const handleSendingEmail = async (param: any) => {
    setLoading(true)
    const result = await send_email_to_customer(query.email)
    setLoading(false)
    if(result.status) toast.success('Email sent successfully')
  }

  const accessTokenExpirationHandler = (e: string) => { }
  const messageHandler = (e: string) => { }
  const errorHandler = (e: string) => { }

  const init = useCallback(async () => {
    const udata = await get_orgusersKYC()
    if (udata.status) {
      setUsers(udata.data)
      setSelectedUser(udata.data[0])
      setQuery({ ...query, email: udata.data[0]?.email ?? '' })
    }
  }, [])

  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    getData()
    getSumsubAccessToken()
  }, [query.email, query.status])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Organization KYC Management
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            {isSuperAdmin(user?.permissionId._id) && <CardHeader title='Organization Admin List' />}
            <CardContent>
              <DataGrid
                autoHeight
                rows={profiledata}
                columns={columns}
                disableRowSelectionOnClick
                hideFooterPagination={true}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card>
            {isSuperAdmin(user?.permissionId._id) && (
              <>
                <Grid container display={'flex'} flexDirection={'row'} spacing={5} mt={2} padding={3}>
                  <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
                    <Button
                      variant={`${query.status == 'all' ? 'contained' : 'outlined'}`}
                      fullWidth
                      color='success'
                      onClick={() => setQuery({ ...query, status: 'all' })}
                    >
                      ALL
                    </Button>
                  </Grid>
                  <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
                    <Button
                      variant={`${query.status == 'Approved' ? 'contained' : 'outlined'}`}
                      fullWidth
                      color='success'
                      onClick={() => setQuery({ ...query, status: 'Approved' })}
                    >
                      Approved
                    </Button>
                  </Grid>
                  <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
                    <Button
                      variant={`${query.status == 'Resubmit' ? 'contained' : 'outlined'}`}
                      fullWidth
                      color='success'
                      onClick={() => setQuery({ ...query, status: 'Resubmit' })}
                    >
                      Resubmit
                    </Button>
                  </Grid>
                  <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
                    <Button
                      variant={`${query.status == 'Not Submitted' ? 'contained' : 'outlined'}`}
                      fullWidth
                      color='success'
                      onClick={() => setQuery({ ...query, status: 'Not Submitted' })}
                    >
                      Not Submitted
                    </Button>
                  </Grid>
                  <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
                    <Button
                      variant={`${query.status == 'In Progress' ? 'contained' : 'outlined'}`}
                      fullWidth
                      color='success'
                      onClick={() => setQuery({ ...query, status: 'In Progress' })}
                    >
                      In Progress
                    </Button>
                  </Grid>
                  <Grid item xs={12} lg={2} sm={4} sx={{ padding: '0.2rem' }}>
                    <Button
                      variant={`${query.status == 'Postpone Evaluation' ? 'contained' : 'outlined'}`}
                      fullWidth
                      color='success'
                      onClick={() => setQuery({ ...query, status: 'Postpone Evaluation' })}
                    >
                      Postpone Evaluation
                    </Button>
                  </Grid>
                </Grid>

                <Box sx={{ padding: '2rem 0.6rem 0.5rem' }}>
                  <Stack flexDirection={'row'} columnGap={3}>
                    <Grid item md={4} sm={12} xs={12}>
                      <CustomTextField
                        fullWidth
                        select
                        value={query.email === '' ? users[0]?.email ?? '' : query.email}
                        name='email'
                        onChange={handleInput}
                      >
                        {users.map((item: any, i: number) => (
                          <MenuItem value={item.email ?? ''} key={i}>
                            {item.email ?? ''}
                          </MenuItem>
                        ))}
                      </CustomTextField>
                    </Grid>
                    <Grid item md={4} sm={12} xs={12}>
                      <CustomTextField
                        select
                        value={selectedUser?.is_kyc_completed == true ? 1 : 0}
                        name='email'
                        onChange={e => handleKycCompleteStatus(e.target.value, selectedUser._id)}
                      >
                        <MenuItem value={1} key={0}>
                          Approved
                        </MenuItem>
                        <MenuItem value={0} key={1}>
                          Not Approved
                        </MenuItem>
                      </CustomTextField>
                    </Grid>
                    <Grid item md={4} sm={12} xs={12}>
                      <Button disabled={selectedUser?.is_kyc_completed || isOrgnisationAdmin(selectedUser?.permissionId)} variant='outlined' color='info' sx={{ float: 'right' }} onClick={() => handleSendingEmail(selectedUser)}>Send Onboarding Email to Client</Button>
                    </Grid>
                  </Stack>
                </Box>
              </>
            )}
            {Object.keys(data).map(
              (stepName: any) =>
                stepName !== 'ext' && (
                  <Accordion defaultExpanded>
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls='panel1-content'
                      id='panel1-header'
                      sx={{
                        background: '#52535e',
                        cursor: 'default'
                      }}
                    >
                      <Grid
                        container
                        sx={{
                          padding: '.21rem 1.2rem',
                          background: '#52535e'
                        }}
                      >
                        <Typography sx={{ color: 'white' }}>
                          {stepName == 1 && 'Step *1 to Perform Identifty check Online'}
                          {stepName == 2 && 'Step *2 to Perform a liveness check online (Mandatory)'}
                          {stepName == 3 && 'Step 3 to Conduct offline UBO / Business document checks'}
                          {stepName == 4 && 'Step 4 to Perform additional offline checks'}
                          <br />
                          {stepName == 1 && '(ALL documents are mandatory)'}
                          {stepName == 2 && 'Refer https://support.sumsub.com/general-rules/photo-requirements'}
                          {stepName == 3 && '(Mandatory depending on the country)'}
                          {stepName == 4 &&
                            '(Optional, but the Admin team may request any of these documents if necessary)'}
                        </Typography>
                      </Grid>
                    </AccordionSummary>
                    {Object.keys(data[stepName]).map((keyName: any, index) => (
                      <AccordionDetails>
                        <Box key={index} sx={{ p: '0 1.2rem' }}>
                          <Grid
                            sx={{ ':hover': { background: '#00000022' }, mt: 0, padding: '0 !important' }}
                            container
                            spacing={6}
                          >
                            <Grid
                              display={'flex'}
                              alignItems={'center'}
                              item
                              sx={{
                                borderBottom: '1px solid',
                                paddingTop: '.5rem !important',
                                paddingBottom: '.5rem !important'
                              }}
                              md={4}
                              xs={6}
                            >
                              {data[stepName][keyName].label}
                            </Grid>
                            <Grid
                              display={'flex'}
                              alignItems={'center'}
                              item
                              sx={{
                                borderBottom: '1px solid',
                                paddingTop: '.5rem !important',
                                paddingBottom: '.5rem !important'
                              }}
                              md={2}
                              xs={6}
                            >
                              {isSuperAdmin(user?.permissionId._id) && (
                                <CustomTextField
                                  select
                                  value={data[stepName][keyName].status === undefined ? 'Not Submitted' : data[stepName][keyName].status}
                                  name='status'
                                  onChange={e => handleKycStatus(e.target.value, keyName)}
                                >
                                  {(data[stepName][keyName]?.status === 'Postpone Evaluation')
                                    ? Object.keys(KYCSTATUSType_default).map((key: any, i: number) => (
                                      <MenuItem value={KYCSTATUSType_default[key]} key={i}>
                                        {KYCSTATUSType_default[key]}
                                      </MenuItem>
                                    ))
                                    : Object.keys(KYCSTATUSType).map((key: any, i: number) => (
                                      <MenuItem value={KYCSTATUSType[key] ?? ''} key={i}>
                                        {KYCSTATUSType[key] ?? ''}
                                      </MenuItem>
                                    ))}
                                </CustomTextField>
                              )}
                            </Grid>

                            <Grid
                              display={'flex'}
                              alignItems={'center'}
                              item
                              sx={{
                                borderBottom: '1px solid',
                                paddingTop: '.5rem !important',
                                paddingBottom: '.5rem !important'
                              }}
                              md={2}
                              xs={6}
                            >
                              <CustomChip
                                rounded
                                skin='light'
                                size='small'
                                label={data[stepName][keyName]?.status ?? 'Not Submitted'}
                                color={statusOBJ[data[stepName][keyName]?.status ?? 'Not Submitted']}
                                sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
                              />
                            </Grid>
                            <Grid
                              item
                              md={4}
                              xs={12}
                              display={'flex'}
                              sx={{ borderBottom: '1px solid', pb: 0.5, padding: '0 !important' }}
                              justifyContent={'space-between'}
                            >
                              <Tooltip placement={'top'} title={'Click here to Upload.'}>
                                <Button
                                  color='info'
                                  size='small'
                                  disabled={
                                    data[stepName][keyName].status == KYCSTATUSType.approved ||
                                    data[stepName][keyName].status == KYCSTATUSType.postpone
                                  }
                                  onClick={() => {
                                    setModelKeyName(keyName)
                                    setOpen(true)
                                  }}
                                >
                                  Upload
                                </Button>
                              </Tooltip>
                              {data[stepName][keyName].validateOnline && (
                                <Tooltip placement={'top'} title={'Click here to Validate Online.'}>
                                  <Button
                                    color='info'
                                    size='small'
                                    disabled={
                                      data[stepName][keyName].status == KYCSTATUSType.approved ||
                                      data[stepName][keyName].status == KYCSTATUSType.postpone
                                    }
                                    onClick={() => {
                                      setModelKeyName(keyName)
                                      handleSumsubopen(keyName)
                                    }}
                                  >
                                    Validate Online
                                  </Button>
                                </Tooltip>
                              )}
                              <Tooltip placement={'top'} title={'Click here to Download.'}>
                                <Button
                                  disabled={!data[stepName][keyName].filename}
                                  color='info'
                                  size='small'
                                  onClick={() => {
                                    if (!data['ext']?.createdBy) return toast.error('No Uploaded File.')
                                    fileURL = `payouttrx/${data['ext'].createdBy}/${data[stepName][keyName].filename}`
                                    download()
                                  }}
                                >
                                  Download
                                </Button>
                              </Tooltip>
                            </Grid>
                          </Grid>
                        </Box>
                      </AccordionDetails>
                    ))}
                  </Accordion>
                )
            )}
          </Card>
        </Grid>
      </Grid>
      <Dialog
        open={open}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            setOpen(false)
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <FileUploaderRestrictions
            accept={{
              'application/msword': ['.jpg', '.jpeg', '.png', '.pdf']
            }}
            extentions='*.JPG, *.JPEG, *.PNG, *.PDF'
            setFiles={setFile}
            files={file}
            maxSize={['52428800', '50MB']}
          />
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={() => setOpen(false)}>
            Disagree
          </Button>
          <Button disabled={!file.length} color='success' onClick={handleUploading}>
            Upload
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog fullWidth maxWidth='md' onClose={() => setSumsubOpen(false)} open={sumsubOpen}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            {'Upload Document'}
          </Typography>
        </DialogTitle>
        <DialogContent
          sx={{
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          {accessToken ? (
            <SumsubWebSdk
              accessToken={accessToken}
              expirationHandler={accessTokenExpirationHandler}
              // config={config}
              // options={options}
              onMessage={messageHandler}
              onError={errorHandler}
            />
          ) : (
            ''
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

export default OrgKYCManage
