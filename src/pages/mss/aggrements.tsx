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
import CustomChip from 'src/@core/components/mui/chip'
import dayjs from 'dayjs'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'
import { useLoading } from 'src/hooks/useAuth'
import { change_doc_status, create_doc, export_mss, get_doc } from 'src/_api/mss_aggrement'
import { docRowType, mssType } from 'src/types/apps/mss_aggrementType'
import FileUploaderRestrictions from '../kycmanager/uploadComponent/uploadcomponent'
import '@cyntler/react-doc-viewer/dist/index.css'
import DocViewer, { DocViewerRenderers } from '@cyntler/react-doc-viewer'
import { apidomain, isSuperAdmin, mss_aggrement } from 'src/configs'
import { ButtonGroup, ClickAwayListener, FormControlLabel, Grow, MenuItem, MenuList, Paper, Popper, Switch, Tooltip } from '@mui/material'
import { getAvailableDownload } from 'src/_api'

import { useAuth } from 'src/hooks/useAuth'
import { Stack } from '@mui/system'
import { right } from '@popperjs/core'

interface docData {
  username: string
  docname: string
}

interface QueryType {
  email: string,
  status: string
}

const schema = yup.object().shape({
  docname: yup.string().required()
})

const defaultValues: docData = {
  username: '',
  docname: ''
}

interface CellType {
  row: docRowType
}

let useremail: string = ''

const UserManage = () => {
  // ** States
  const { user } = useAuth()
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [query, setQuery] = useState<QueryType>({
    email: '',
    status: 'all'
  })
  const [open, setOpen] = useState<boolean>(false)
  const [viewOpen, setViewOpen] = useState<boolean>(false)
  const [file, setFile] = useState<File[]>([])
  const [docInfo, setDocInfo] = useState<{ docname: string; filename: string }>({ docname: '', filename: '' })
  const [orgId, setOrgId] = useState<any>(null)
  //export
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_mss(options[index])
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

  const downloadTemplate = async (key: string) => {
    let a = window.document.createElement('a')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.href = `${apidomain}/${key}`
    let e: any = window.document.createEvent('MouseEvents')
    e.initMouseEvent('click', true, true)
    a.dispatchEvent(e)
  }

  const handleToggle = () => setExportOpen(prevOpen => !prevOpen)

  const handleDialogToggle = () => setOpen(!open)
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

  const handleEditPermission = (row: docRowType) => {
    setValue('username', row.username)
    setValue('docname', 'Vaults Business Master Services Agreement (MSA).pdf')
    setOrgId(row.orgID)
    useremail = row.email
    setFile([])
    setOpen(true)
  }

  const handleChangeStatus = async (type: string, email: string) => {
    setLoading(true)
    const rdata = await change_doc_status({
      email,
      pagenation: paginationModel,
      status: Boolean(type),
      query
    })
    if (rdata.status) {
      setData(rdata.data)
      toast.success('successfully changed status')
    }
    setLoading(false)
  }

  const viewDoc = (filename: string, docname: string) => {
    if (!filename) return
    setDocInfo({ filename, docname })
    setViewOpen(true)
  }

  const onSubmit = async (data: docData) => {
    const formdata = new FormData()
    if (file.length > 0) formdata.append('docFile', file[0])
    else return toast.error('Select Document.')
    setLoading(true)
    formdata.append('docname', data.docname)
    formdata.append('id', orgId)
    formdata.append('useremail', useremail)
    formdata.append('description', 'file description')
    const rdata = await create_doc(formdata)
    if (rdata.status) {
      toast.success('successfully created.')
      init()
    }
    handleDialogToggle()
    setLoading(false)
  }

  const columns: GridColDef[] = [
    // {
    //   flex: 0.15,
    //   minWidth: 150,
    //   sortable: false,
    //   field: 'actions',
    //   headerName: 'Actions',
    //   renderCell: ({ row }: CellType) => {
    //     return (
    //       <Box sx={{ display: 'flex', alignItems: 'center' }} gap={1}>
    //         <IconButton onClick={() => handleEditPermission(row)}>
    //           <Icon icon='tabler:edit' />
    //         </IconButton>
    //         <IconButton onClick={() => viewDoc(row.doc_filename, row.docname)}>
    //           <Icon icon='tabler:eye' />
    //         </IconButton>
    //         {row.doc_filename && (
    //           <a target='_blank' download rel='noopener noreferrer' href={`${apidomain}/${row.doc_filename}`}>
    //             <IconButton>
    //               <Icon icon='tabler:download' />
    //             </IconButton>
    //           </a>
    //         )}
    //       </Box>
    //     )
    //   }
    // },
    {
      flex: 0.25,
      minWidth: 350,
      field: 'upload',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }} gap={5}>
          <CustomChip
            icon={<Icon icon='tabler:upload' />}
            rounded
            skin='light'
            disabled={row.status}
            size='small'
            label='upload'
            color={'success'}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
            onClick={() => handleEditPermission(row)}
          />
          <CustomChip
            icon={<Icon icon='tabler:eye' />}
            rounded
            disabled={!row.doc_filename}
            skin='light'
            size='small'
            label='view'
            color={'warning'}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
            onClick={() => viewDoc(row.doc_filename, row.docname)}
          />
          <CustomChip
            icon={<Icon icon='tabler:download' />}
            rounded
            disabled={(isSuperAdmin(user?.permissionId._id) && !row.doc_filename) || (!isSuperAdmin(user?.permissionId._id) && row.status)}
            skin='light'
            size='small'
            label='download'
            color={'info'}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
            onClick={() => downloadTemplate(isSuperAdmin(user?.permissionId._id) ? row.doc_filename : 'Vaults Business Master Services Agreement (MSA).pdf')}
          />
        </Box>
      )
    },
    {
      flex: 0.1,
      field: 'status',
      minWidth: 150,
      headerName: 'Status',
      renderCell: ({ row }: CellType) => {
        return isSuperAdmin(user?.permissionId._id) ? (
          <CustomTextField
            disabled={!row.doc_filename}
            select
            value={row.status == true ? 1 : 0}
            onChange={e => handleChangeStatus(e.target.value, row.email)}
          >
            <MenuItem value={1} key={0}>
              Approved
            </MenuItem>
            <MenuItem value={0} key={1}>
              Not Approved
            </MenuItem>
          </CustomTextField>
        ) : (
          row.doc_id ?
            <CustomChip
              rounded
              skin='light'
              size='small'
              label={`${row.status ? 'Approved' : 'Not Approved'}`}
              color={row.status ? 'success' : 'error'}
              sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
            /> :
            <CustomChip
              rounded
              skin='light'
              size='small'
              label={`No data`}
              color='secondary'
              sx={{ textTransform: 'capitalize', cursor: 'not-allowed' }}
            />
        )
      }
    },
    {
      flex: 0.15,
      minWidth: 400,
      sortable: false,
      field: 'docname',
      headerName: 'Document Name'
    },
    {
      flex: 0.15,
      minWidth: 270,
      sortable: false,
      field: 'username',
      headerName: 'Organization Name'
    },
    {
      flex: 0.15,
      minWidth: 270,
      sortable: false,
      field: 'email',
      headerName: 'Email'
    },
    {
      flex: 0.15,
      minWidth: 180,
      sortable: false,
      field: 'role',
      headerName: 'Role',
      renderCell: ({ row }: CellType) => (
        <CustomChip
          rounded
          skin='light'
          size='small'
          label={row.permissionId?.title}
          color='info'
          sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
        />)
    },
    {
      flex: 0.25,
      minWidth: 250,
      field: 'createdAt',
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => row.createdAt && dayjs(row.createdAt).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      flex: 0.1,
      minWidth: 150,
      sortable: false,
      field: 'doc_id',
      headerName: 'Document Id'
    },

  ]

  const init = async () => {
    setLoading(true)
    const rdata = await get_doc({ pagenation: paginationModel, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  useEffect(() => {
    ; (async () => {
      const rdata_ = await getAvailableDownload(mss_aggrement)
      if (rdata_.status && rdata_.data) {
        setIsexportavailable(true)
      }
    })()
  }, [])
  useEffect(() => {
    init()
  }, [paginationModel, query])
  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                MSA/ Aggrement
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box
              gap={3}
              sx={{
                p: 5,
                pb: 3,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'end',
                justifyContent: isSuperAdmin(user?.permissionId._id) ? 'space-between' : 'end'
              }}
            >
              {isSuperAdmin(user?.permissionId._id) ? (
                <Stack display='flex' flexDirection='row' gap={2} alignItems='end'>
                  <CustomTextField
                    onChange={(e: any) => setQuery({ ...query, email: e.target.value })}
                    value={query.email}
                    label='Search by email'
                    placeholder='Input Email'
                  />
                  <Button variant={query.status == 'all' ? 'contained' : 'outlined'} sx={{ width: 120 }} onClick={() => setQuery({ ...query, status: 'all'})}>All</Button>
                  <Button variant={query.status == 'approved' ? 'contained' : 'outlined'} sx={{ width: 120 }} onClick={() => setQuery({ ...query, status: 'approved'})}>Approved</Button>
                  <Button variant={query.status == 'pending' ? 'contained' : 'outlined'} sx={{ whiteSpace: 'nowrap' }} onClick={() => setQuery({ ...query, status: 'pending'})}>Awaiting Approval</Button>
                </Stack>
              ) : ''}
              {isexportavailable ? (
                <ButtonGroup variant='contained' ref={anchorRef} aria-label='split button' sx={{ flex: 'right' }}>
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
            <DataGrid
              autoHeight
              rows={data.data.map(
                (row: { username: string; mss_aggrement: mssType[] | undefined; email: string, permissionId: any, id: any }, index) => ({
                  id: index,
                  orgID: row.id,
                  username: row.username,
                  email: row.email,
                  permissionId: row.permissionId,
                  ...(row.mss_aggrement?.[0] ?? {})
                })
              )}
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
      </Grid >

      <Dialog
        open={open}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={() => setOpen(false)}
      >
        <DialogTitle id='alert-dialog-title'>Upload Document</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name='username'
              control={control}
              render={({ field: { value } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  disabled={true}
                  label='Email'
                  placeholder='Email'
                />
              )}
            />
            <Controller
              name='docname'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  disabled
                  value={value}
                  sx={{ mb: 4 }}
                  label='Document name'
                  onChange={onChange}
                  placeholder='Document name'
                  error={Boolean(errors.docname)}
                  {...(errors.docname && { helperText: errors.docname.message })}
                />
              )}
            />
            <FileUploaderRestrictions
              setFiles={setFile}
              files={file}
              accept={{
                'application/msword': ['.doc', '.docx', '.pdf']
              }}
              extentions='*.doc, *.docx, *.pdf'
            />
            <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
              <Button type='submit' variant='contained'>
                Update Document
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
        </DialogContent>
      </Dialog>

      <Dialog
        aria-labelledby='customized-dialog-title'
        sx={{ '& .MuiDialog-paper': { minWidth: '70vw' } }}
        open={viewOpen}
        disableEscapeKeyDown
        onClose={() => setViewOpen(false)}
      >
        <DialogTitle id='preview-docs'><Stack display='flex' alignItems='center' flexDirection='row' justifyContent={'space-between'}>{docInfo.docname}<Button color='error' size='small' onClick={() => setViewOpen(false)}>Close</Button></Stack></DialogTitle>
        <DialogContent style={{ minWidth: '70vw' }}>
          <DocViewer
            documents={[{ uri: `${apidomain}/${docInfo.filename}` }]}
            pluginRenderers={DocViewerRenderers}
            config={{
              pdfZoom: {
                defaultZoom: 1,
                zoomJump: 0.2
              }
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

export default UserManage
