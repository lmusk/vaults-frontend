import React, { ChangeEvent, useContext, useEffect, useState } from 'react'
// ** MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import {
  Button,
  ButtonGroup,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControlLabel,
  MenuItem,
  SelectChangeEvent,
  Switch
} from '@mui/material'
import { allget_orgpermission } from 'src/_api'
import Box from '@mui/material/Box'
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import CustomTextField from 'src/@core/components/mui/text-field'
import {
  orgcreate_sidebars,
  orgdelete_sidebars,
  orgget_sidebars,
  orgorderupdate_sidebars,
  orgupdate_sidebars
} from 'src/_api/orgsidebarmanage'
import { createSidebarParams } from 'src/types/apps/sidebarType'

import TreeView from '@mui/lab/TreeView'
import { styled } from '@mui/material/styles'
import TreeItem, { TreeItemProps } from '@mui/lab/TreeItem'

// ** Custom Icon Import
import Icon from 'src/@core/components/icon'
import { toast } from 'react-hot-toast'
import { LoadingContext } from 'src/context/LoadingContext'
import PageHeader from 'src/@core/components/page-header'

interface Props {
  direction: 'ltr' | 'rtl'
}

interface sideItemProps {
  title: string
  icon: string
  navLink: string
  status: boolean
  pid?: string
  id?: string
  _id?: string
  roles?: any
}

type StyledTreeItemProps = TreeItemProps & {
  labelItem: sideItemProps
}

// Styled TreeItem component
const StyledTreeItemRoot = styled(TreeItem)<TreeItemProps>(({ theme }) => ({
  '&:hover > .MuiTreeItem-content:not(.Mui-selected)': {
    backgroundColor: theme.palette.action.hover
  },
  '& .MuiTreeItem-content': {
    paddingRight: theme.spacing(3),
    borderTopRightRadius: theme.spacing(4),
    borderBottomRightRadius: theme.spacing(4),
    fontWeight: theme.typography.fontWeightMedium
  },
  '& .MuiTreeItem-label': {
    fontWeight: 'inherit',
    paddingRight: theme.spacing(3)
  },
  '& .MuiTreeItem-group': {
    marginLeft: 0,
    '& .MuiTreeItem-content': {
      paddingLeft: theme.spacing(4),
      fontWeight: theme.typography.fontWeightRegular
    }
  }
}))

const schema = yup.object().shape({
  title: yup.string().required(),
  icon: yup.string().required(),
  navLink: yup.string().required()
})

interface roleItemProps {
  label: string
  value: string
}

const defaultValues = {
  title: '',
  icon: '',
  navLink: '',
  status: false,
  roles: []
}

interface sideItemProps {
  title: string
  icon: string
  navLink: string
  status: boolean
  pid?: string
  id?: string
  _id?: string
  roles?: any
}

const ITEM_HEIGHT = 48
const ITEM_PADDING_TOP = 8
const MenuProps = {
  PaperProps: {
    style: {
      width: 250,
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP
    }
  }
}

const SideBarManage = ({ direction }: Props) => {
  const { setLoading } = useContext(LoadingContext)

  const [update, setUpdate] = useState<boolean>(false)
  const [action, setAction] = useState<string>('')

  const [roles, setRoles] = useState<string[]>([])
  const [status, setStatus] = useState<boolean>(false)

  const [sidebardata, setSidebardata] = useState([])

  const [item, setItem] = useState<sideItemProps>({
    title: '',
    icon: '',
    navLink: '',
    pid: '',
    id: '',
    _id: '',
    status: false,
    roles: []
  })

  const [permissions, setPermissions] = useState([])
  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClickOpen = () => setConfirmationopen(true)

  const handleClose = () => setConfirmationopen(false)

  const {
    reset,
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const handleChange = (event: SelectChangeEvent<unknown>) => {
    setRoles(event.target.value as string[])
  }

  const handleStatus = (event: ChangeEvent<HTMLInputElement>) => {
    setStatus(event.target.checked)
  }

  const add = () => {
    setAction('add')
    handleDialogToggle()
    setUpdate(false)
  }

  const inadd = () => {
    if (!item.title.length) {
      toast.error('please select item.')
      return
    } else {
      setAction('inadd')
      handleDialogToggle()
      setUpdate(false)
    }
  }

  const itemedit = () => {
    if (!item.title.length) {
      toast.error('please select item.')
      return
    }
    setAction('edit')
    handleDialogToggle()
    setUpdate(true)
    setValue('title', item.title)
    setValue('icon', item.icon)
    setValue('navLink', item.navLink)
    setStatus(item.status)

    let rows: any = []
    for (let key in item.roles) {
      if (item.roles[key]) {
        let select: any = permissions.find((obj: any) => obj.value === key)
        if (select) {
          rows.push(select.value)
        }
      }
    }
    setRoles(rows)
  }

  const itemupdown = async (action: string) => {
    if (!item.title.length) {
      toast.error('please select item.')
      return
    }
    let param = {
      action: action,
      _id: item._id
    }
    setLoading(true)
    const rdata = await orgorderupdate_sidebars(param)
    setLoading(false)
    if (rdata.status) {
      setSidebardata(rdata.data)
    }
  }

  const itemdelete = () => {
    if (!item.title.length) {
      toast.error('please select item.')
      return
    }
    handleClickOpen()
  }

  const onDeleteSubmit = async () => {
    handleClose()
    setLoading(true)
    const rdata = await orgdelete_sidebars({ _id: item._id })
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully deleted.')
      setSidebardata(rdata.data)
    }
  }

  const SidebarItemhandleStatus = async (event: ChangeEvent<HTMLInputElement>, labelItem: sideItemProps) => {
    // setStatus(event.target.checked)
    let upparam = {
      item: {
        title: labelItem.title,
        icon: labelItem.icon,
        navLink: labelItem.navLink,
        status: event.target.checked,
        pid: labelItem.pid,
        roles: labelItem.roles
      },
      _id: labelItem._id
    }
    const rdata = await orgupdate_sidebars(upparam)
    if (rdata.status) {
      setSidebardata(rdata.data)
      toast.success('success')
    }
  }

  const onSubmit = async (data: sideItemProps) => {
    let param: createSidebarParams = data
    let pid = '0'

    if (action === 'add') {
      if (item && item.pid) {
        pid = item.pid
      }
    } else if (action === 'inadd') {
      if (item && item.id) {
        pid = item.id
      }
    } else if (action === 'edit') {
      if (item && item.pid) {
        pid = item.pid
      }
    }

    param.pid = pid
    let role: any = {}
    for (let i = 0; i < roles.length; i++) {
      role[roles[i]] = true
    }
    param.roles = role
    param.status = status
    setLoading(true)
    if (update) {
      let upparam = {
        item: param,
        _id: item._id
      }
      const rdata = await orgupdate_sidebars(upparam)
      if (rdata.status) {
        setSidebardata(rdata.data)
        toast.success('success')
      }
    } else {
      const rdata = await orgcreate_sidebars(param)
      if (rdata.status) {
        setSidebardata(rdata.data)
        toast.success('success')
      }
    }
    setLoading(false)
    handleDialogToggle()
  }

  const init = async () => {
    setLoading(true)
    const rdata = await allget_orgpermission()
    if (rdata.status) {
      setPermissions(rdata.data)
    }
    const srdata = await orgget_sidebars()
    if (srdata.status) {
      setSidebardata(srdata.data)
    }
    setLoading(false)
  }

  useEffect(() => {
    init()
  }, [])

  const ExpandIcon = <Icon icon={direction === 'rtl' ? 'tabler:chevron-left' : 'tabler:chevron-right'} />

  const StyledTreeItem = (props: StyledTreeItemProps) => {
    // ** Props
    const { labelItem, ...other } = props

    return (
      <StyledTreeItemRoot
        {...other}
        label={
          <Box sx={{ py: 1, display: 'flex', alignItems: 'center', '& svg': { mr: 1 } }}>
            <Grid container>
              <Grid item md={2.4} alignItems={"center"} display={"flex"}>
                <Typography variant='body2' sx={{ flexGrow: 1, fontWeight: 'inherit' }}>
                  {labelItem.id}
                </Typography>
              </Grid>
              <Grid item md={2.4} alignItems={"center"} display={"flex"}>
                <Box display={'flex'}>
                  <Icon icon={labelItem.icon} color='inherit' />
                  <Typography variant='body2' sx={{ flexGrow: 1, fontWeight: 'inherit' }}>
                    {labelItem.title}
                  </Typography>
                </Box>
              </Grid>
              {/* <Grid item md={2.4}></Grid> */}
              <Grid item md={2.4}>
                <FormControlLabel
                  label=''
                  control={<Switch checked={labelItem.status} onChange={e => SidebarItemhandleStatus(e, labelItem)} />}
                />
              </Grid>
              <Grid item md={2.4} alignItems={"center"} display={"flex"}>
                {labelItem.navLink ? (
                  <Typography sx={{ width: '100px' }} variant='body2' color='inherit'>
                    {labelItem.navLink}
                  </Typography>
                ) : null}
              </Grid>
            </Grid>
          </Box>
        }
      />
    )
  }

  const childrenItemRender = (item: any) => {
    if (item.children.length) {
      return (
        <>
          {item.children &&
            item.children.map((subitem: any, i: number) => (
              <StyledTreeItem
                key={i}
                nodeId={subitem.id}
                labelItem={subitem}
                onClick={() => setItem(subitem)}
                sx={{
                  marginLeft: '1.5rem'
                }}
              >
                {childrenItemRender(subitem)}
              </StyledTreeItem>
            ))}
        </>
      )
    } else {
      return null
    }
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <PageHeader
          title={
            <Typography variant='h4' sx={{ mb: 1 }}>
              SideBar Manage
            </Typography>
          }
          subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
        />
      </Grid>
      <Grid item xs={12}>
        <ButtonGroup variant='outlined' color='secondary'>
          <Button color='primary' onClick={add}>
            Add
          </Button>
          <Button color='primary' onClick={inadd}>
            In Add
          </Button>
          <Button color='success' onClick={itemedit}>
            Edit
          </Button>
          <Button color='success' onClick={() => itemupdown('up')}>
            Up
          </Button>
          <Button color='success' onClick={() => itemupdown('down')}>
            Down
          </Button>
          <Button color='error' onClick={itemdelete}>
            Delete
          </Button>
        </ButtonGroup>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <TreeView
            sx={{ minHeight: 240 }}
            // defaultExpanded={['3']}
            defaultExpandIcon={ExpandIcon}
            defaultCollapseIcon={<Icon icon='tabler:chevron-down' />}
          >
            {sidebardata &&
              sidebardata.map((item: any, i: number) => (
                <StyledTreeItem key={i} nodeId={item.id} labelItem={item} onClick={() => setItem(item)}>
                  {childrenItemRender(item)}
                </StyledTreeItem>
              ))}
          </TreeView>
        </Card>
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
            Add New Permission
          </Typography>
          <Typography color='text.secondary'>Permissions you may use and assign to your users.</Typography>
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
            <form onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='title'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='title'
                    onChange={onChange}
                    placeholder='title'
                    error={Boolean(errors.title)}
                    {...(errors.title && { helperText: errors.title.message })}
                  />
                )}
              />
              <Controller
                name='icon'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='icon'
                    onChange={onChange}
                    placeholder='icon'
                    error={Boolean(errors.icon)}
                    {...(errors.icon && { helperText: errors.icon.message })}
                  />
                )}
              />
              <Controller
                name='navLink'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='navLink'
                    onChange={onChange}
                    placeholder='navLink'
                    error={Boolean(errors.navLink)}
                    {...(errors.navLink && { helperText: errors.navLink.message })}
                  />
                )}
              />

              <CustomTextField
                select
                fullWidth
                label='roles view'
                id='select-multiple-default'
                sx={{ mb: 4 }}
                SelectProps={{ MenuProps, multiple: true, value: roles, onChange: e => handleChange(e) }}
              >
                {permissions.map((item: roleItemProps) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </CustomTextField>

              <FormControlLabel label='status' control={<Switch checked={status} onChange={handleStatus} />} />

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update item' : 'Create item'}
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
    </Grid>
  )
}

export default SideBarManage
