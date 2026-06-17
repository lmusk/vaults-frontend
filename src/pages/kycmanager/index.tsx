// ** React Imports
import React, { useCallback, useContext, useEffect, useState } from 'react'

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
  AccordionDetails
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
import { get_kyclist, get_usersKYC, uploadKYC, get_kyc_token, update_kycstatus } from 'src/_api'
import { apidomain, isSuperAdmin, KYCSTATUSType, KYCSTATUSType_default, Sumsub_KYC } from 'src/configs'
import { ThemeColor } from 'src/@core/layouts/types'
import FileUploaderRestrictions from './uploadComponent/uploadcomponent'
import CustomChip from 'src/@core/components/mui/chip'

import toast from 'react-hot-toast'
import { useAuth } from 'src/hooks/useAuth'
let fileURL = ''

interface StatusType {
  [key: string]: ThemeColor
}

const statusOBJ: StatusType = {
  Approved: 'success',
  'In Progress': 'info',
  Rejected: 'error',
  Resubmit: 'error',
  'Postpone Evaluation': 'info'
}

const KYCManage = () => {
  const { user } = useAuth()

  // ** State
  const { setLoading } = useContext(LoadingContext)
  const [data, setData] = useState<any>({})
  const [users, setUsers] = useState<any[]>([])
  const [query, setQuery] = useState<{ email: string; status: string }>({
    email: '',
    status: 'all'
  })
  const [accessToken, setAccessToken] = useState<string>('')
  const [modelKeyName, setModelKeyName] = useState<string>('')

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

  const handleInput = (e: any) => setQuery({ ...query, [e.target.name]: e.target.value })

  const handleKycStatus = async (status: string, field: string) => {
    setLoading(true)
    const rdata = await update_kycstatus({ status, field, userEmail: query.email })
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

  const handleUploading = async () => {
    if (!file || !file?.length || query.email === '' || modelKeyName === '') return
    let param: any = new FormData()
    param.append('file', file[0])
    param.append('modelKeyName', modelKeyName)
    param.append('_id', users.find((item: any) => item.email === query.email)?._id)
    param.append('email', query.email)
    setLoading(true)
    uploadKYC(param)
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
    const rdata = await get_kyclist({ query: query })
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
  }

  const getSumsubAccessToken = async (keyName?: string) => {
    if (query.email === '') {
      return
    }
    const userid = users.filter((item: any) => item.email == query.email)[0]._id
    const token_payload = keyName ? userid + keyName : userid
    setLoading(true)
    const rdata = await get_kyc_token(token_payload)
    setLoading(false)
    if (rdata.data) {
      setAccessToken(rdata.data)
    }
  }

  const accessTokenExpirationHandler = (e: string) => { }
  const messageHandler = (e: string) => { }
  const errorHandler = (e: string) => { }

  const init = useCallback(async () => {
    const udata = await get_usersKYC()
    if (udata.status) {
      setUsers(udata.data)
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
                Users KYC Management
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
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
                  variant={`${query.status == 'Rejected' ? 'contained' : 'outlined'}`}
                  fullWidth
                  color='success'
                  onClick={() => setQuery({ ...query, status: 'Rejected' })}
                >
                  Rejected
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
              <Stack flexDirection={'row'} justifyContent={'space-between'}>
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
              </Stack>
            </Box>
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
                              md={4} xs={6}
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
                              md={2} xs={6}
                            >
                              {isSuperAdmin(user?.permissionId._id) && (
                                <CustomTextField
                                  select
                                  name='status'
                                  value={data[stepName][keyName].status === undefined ? 'Postpone Evaluation' : data[stepName][keyName].status}
                                  onChange={e => handleKycStatus(e.target.value, keyName)}
                                >
                                  {(data[stepName][keyName].status === undefined || data[stepName][keyName]?.status === 'Postpone Evaluation')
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
                              md={2} xs={6}
                            >
                              <CustomChip
                                rounded
                                skin='light'
                                size='small'
                                label={data[stepName][keyName]?.status ?? 'Postpone Evaluation'}
                                color={statusOBJ[data[stepName][keyName]?.status ?? 'Postpone Evaluation']}
                                sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
                              />
                            </Grid>
                            <Grid
                              item
                              md={4} xs={12}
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
                                    data[stepName][keyName].status == KYCSTATUSType.postpone ||
                                    data[stepName][keyName].status == undefined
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
                                      data[stepName][keyName].status == KYCSTATUSType.postpone ||
                                      data[stepName][keyName].status == undefined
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

export default KYCManage
