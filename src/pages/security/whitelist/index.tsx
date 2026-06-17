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
import { useLoading } from 'src/hooks/useAuth'
import { get_whitelist, edit_whitelist, export_whitelist } from 'src/_api/security'
import { ValidateIPaddress } from 'src/configs/validator'
import {
  ButtonGroup,
  ClickAwayListener,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  SelectChangeEvent,
  Stack
} from '@mui/material'
import { whitelistRowType } from 'src/types/apps/securityType'

// ** Third Party Imports
import { apidomain, whitelist } from 'src/configs'
import { getAvailableDownload } from 'src/_api'
import { getPSPnames } from 'src/_api/payouttrx'

interface QueryType {
  username: string
  ipaddress: string
  deletedip: string
  pspName: string
  // deletedAtFrom: Date
  // deletedAtTo: Date
}

interface CellType {
  row: whitelistRowType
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

const WhitelistManage = () => {
  // ** States
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [open, setOpen] = useState<boolean>(false)
  const [ipaddress, setIpaddress] = useState<string>('')
  const [ipaddresslist, setipaddresslist] = useState<any>([])
  const [deletedIPlist, setDeletedIPlist] = useState<any[]>([])

  const [pspNames, setPspNames] = useState<any[]>([])
  const [currentPSPNames, setCurrentPSPNames] = useState<string[]>([])

  const [whitelistitem, setWhitelistitem] = useState<whitelistRowType>({
    id: 0,
    username: '',
    ipaddress: null,
    userId: '',
    pspName: []
  })
  const [query, setQuery] = useState<QueryType>({
    username: '',
    ipaddress: '',
    deletedip: '',
    pspName: ''
    // deletedAtFrom: subMonths(new Date(), 1),
    // deletedAtTo: new Date()
  })

  //**export pdf and exel */
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handlePSPChange = (event: SelectChangeEvent<unknown>) => {
    setCurrentPSPNames(event.target.value as string[])
  }

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_whitelist(options[index])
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

  const handleEditPermission = (row: whitelistRowType) => {
    setOpen(true)
    setWhitelistitem(row)
    setipaddresslist(row.ipaddress ? row.ipaddress : [])
    setCurrentPSPNames(row.pspName ? row.pspName : [])
  }

  const onSubmit = async (e: any) => {
    e.preventDefault()
    handleDialogToggle()
    setLoading(true)
    const rdata = await edit_whitelist({
      data: {
        userId: whitelistitem.userId,
        ipaddress: ipaddresslist,
        deletedIPlist,
        pspName: currentPSPNames
      }
    })
    setIpaddress('')
    setDeletedIPlist([])
    setLoading(false)
    if (rdata.status) {
      init()
    }
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => {
        return (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton onClick={() => handleEditPermission(row)}>
              <Icon icon='tabler:edit' />
            </IconButton>
          </Box>
        )
      }
    },
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'pspName',
      headerName: 'PSP Name'
    },
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'username',
      headerName: 'User Name'
    },
    {
      flex: 0.15,
      minWidth: 250,
      sortable: false,
      field: 'ipaddress',
      headerName: 'Ip',
      renderCell: ({ row }: CellType) => row.ipaddress?.join(', ')
    },
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'deletedip',
      headerName: 'Deleted Ip',
      renderCell: ({ row }: CellType) => row.deletedip?.join(', ')
    },
    {
      flex: 0.25,
      minWidth: 180,
      field: 'deletedAt',
      headerName: 'Deleted At',
      renderCell: ({ row }: CellType) => (row.deletedAt ? new Date(row.deletedAt).toDateString() : null)
    }
  ]

  const ondelete = (params: number) => {
    let conf = JSON.parse(JSON.stringify(ipaddresslist))
    let deletedIP = conf.length === 1 ? conf.splice(params, 1) : conf.splice(params, 1)
    deletedIPlist.push(deletedIP[0])
    setipaddresslist(conf)
  }

  const handleToggle = () => setExportOpen(prevOpen => !prevOpen)
  const handleInputVal = (event: any) => setQuery({ ...query, [event.target.name]: event.target.value })
  const resetQuery = async () => {
    setQuery({
      username: '',
      ipaddress: '',
      deletedip: '',
      pspName: ''
    })
    setLoading(true)
    const rdata = await get_whitelist({
      pagenation: paginationModel,
      query: {
        username: '',
        ipaddress: '',
        deletedip: '',
        pspName: ''
      }
    })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const onaddIpaddress = () => {
    if (ValidateIPaddress(ipaddress) && ipaddresslist.indexOf(ipaddress) === -1) {
      setipaddresslist((prev: any) => {
        return [...prev, ...[ipaddress]]
      })
    }
  }

  const init = async () => {
    setLoading(true)
    const rdata = await get_whitelist({ pagenation: paginationModel, query })
    const pdata = await getPSPnames(true)
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
    if (pdata.status) {
      setPspNames(pdata.data)
    }
  }

  useEffect(() => {
    init()
  }, [paginationModel /* query.deletedAtTo */])

  useEffect(() => {
    getAvailableDownload(whitelist).then(rdata_ => {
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
                White List
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              {/* <Grid md={3} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker'
                    selected={query.deletedAtFrom}
                    startDate={query.deletedAtFrom}
                    endDate={query.deletedAtTo}
                    onChange={(dates: any) => {
                      const [start, end] = dates

                      setQuery({ ...query, deletedAtFrom: start, deletedAtTo: end })
                    }}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={
                      <CustomInput
                        start={query.deletedAtFrom as Date | number}
                        end={query.deletedAtTo as Date | number}
                      />
                    }
                  />
                </DatePickerWrapper>
              </Grid> */}
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  select
                  onChange={handleInputVal}
                  value={query.pspName}
                  fullWidth
                  name='pspName'
                  placeholder='PSP Name'
                >
                  {pspNames.map((item: any, index: number) => (
                    <MenuItem key={index} value={item.name}>
                      {item.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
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
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.ipaddress}
                  fullWidth
                  name='ipaddress'
                  placeholder='Enter IP Address'
                />
              </Grid>
              <Grid md={2.5} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.deletedip}
                  fullWidth
                  name='deletedip'
                  placeholder='Enter Deleted IP Address'
                />
              </Grid>
              <Grid md={2} item display={'flex'}>
                <Button sx={{ mb: 2, float: 'left', ml: 4 }} variant='outlined' onClick={() => init()}>
                  Search
                </Button>
                <Button sx={{ mb: 2, float: 'left', mr: 'auto', ml: 4 }} variant='outlined' onClick={resetQuery}>
                Clear
                </Button>
              </Grid>
              <Grid item md={1.5}>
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
              </Grid>
            </Grid>
            <Box
              sx={{
                p: 5,
                pb: 3,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            ></Box>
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

      <Dialog
        open={open}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={() => setOpen(false)}
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle id='alert-dialog-title'>Edit Whitelist</DialogTitle>
        <DialogContent>
          <form onSubmit={onSubmit}>
            <Grid container>
              <Grid item md={12} mb={4} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
                <CustomTextField
                  select
                  fullWidth
                  id='select-multiple-default'
                  label='PSP Names'
                  placeholder='PSP Names'
                  SelectProps={{ MenuProps, multiple: true, value: currentPSPNames, onChange: e => handlePSPChange(e) }}
                >
                  {pspNames.map((item: any, index: number) => (
                    <MenuItem key={index} value={item.name}>
                      {item.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item md={12} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
                <CustomTextField
                  onChange={(e: any) => setIpaddress(e.target.value)}
                  value={ipaddress}
                  label='Ipaddress'
                  placeholder='Ipaddress'
                />
                <Button size='small' onClick={onaddIpaddress} variant='contained'>
                  add
                </Button>
              </Grid>
              <Grid item md={12} marginTop={'1rem'}>
                <Box>
                  {ipaddresslist.map((ip: string, index: number) => (
                    <Stack key={index} flexDirection={'row'} justifyContent={'space-between'} padding={'0.8rem'}>
                      <Stack>{ip}</Stack>
                      <Button onClick={() => ondelete(index)} size='small' variant='contained'>
                        Del
                      </Button>
                    </Stack>
                  ))}
                </Box>
              </Grid>
            </Grid>
            <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
              <Button type='submit' variant='contained'>
                Update
              </Button>
              <Button
                type='reset'
                variant='tonal'
                color='secondary'
                onClick={() => {
                  handleDialogToggle()
                }}
              >
                Cancel
              </Button>
            </Box>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default WhitelistManage
