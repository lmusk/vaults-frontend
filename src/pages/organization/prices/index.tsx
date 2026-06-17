// ** React Imports
import { ChangeEvent, SyntheticEvent, useCallback, useContext, useEffect, useRef, useState } from 'react'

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

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
// import TableHeader from 'src/views/apps/permissions/TableHeader'

import {
  delete_profileprice,
  export_profileprice,
  get_allcurrency,
  get_IBAN_ass_list,
  get_profileprice,
  getAvailableDownload
} from 'src/_api'
import toast from 'react-hot-toast'
import {
  ButtonGroup,
  ClickAwayListener,
  DialogActions,
  DialogContentText,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper
} from '@mui/material'
import { LoadingContext } from 'src/context/LoadingContext'
import CreatePrice from './createPrices'
import { ProfilePriceRowType } from 'src/_api/organization/profile/type'
import { apidomain, organizationprice } from 'src/configs'

interface CellType {
  row: ProfilePriceRowType
}

const ProfilePrice = () => {
  // ** State
  const defaultColumns: GridColDef[] = [
    {
      flex: 0.2,
      field: 'item',
      minWidth: 300,
      headerName: 'Service Fee Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.name}</Typography>
    },
    {
      flex: 0.25,
      field: 'endeavor_name',
      minWidth: 200,
      headerName: 'Endeavor Name',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.endeavor_name?.pro_name}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'pspName',
      minWidth: 200,
      headerName: 'PSP Name'
    },
    {
      flex: 0.25,
      field: 'currency',
      minWidth: 150,
      headerName: 'Fee Currency',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.currency.currency}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'fixedFee(buy)',
      minWidth: 150,
      headerName: 'Buy Rate(Buy)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.fixedFee_buy}</Typography>
    },
    {
      flex: 0.25,
      field: 'percentFee(buy)',
      minWidth: 200,
      headerName: 'Fee Percentage(Buy)',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row?.percentFee_buy}%</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'fixedFee(sell)',
      minWidth: 150,
      headerName: 'Fee Fixed(Sell)',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.fixedFee_sell}</Typography>
    },

    {
      flex: 0.25,
      field: 'percentFee(sell)',
      minWidth: 200,
      headerName: 'Fee Percentage(Sell)',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row?.percentFee_sell} %</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'note',
      minWidth: 600,
      headerName: 'Fee Description',
      headerClassName: 'width-fit',
      renderCell: ({ row }: CellType) => {
        return (
          <>
            <Typography
              onClick={() => {
                setDPOpen(true)
                setItem(row)
              }}
              sx={{
                color: 'text.secondary',
                width: '600',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                cursor: 'pointer'
              }}
            >
              {row?.description}
            </Typography>
          </>
        )
      }
    }
  ]
  const { setLoading } = useContext(LoadingContext)
  const [isOpen, setDPOpen] = useState(false)

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [currencyList, setCurrencyList] = useState([])

  const [item, setItem] = useState<ProfilePriceRowType>({
    name: '',
    currency: {},
    percentFee_sell: 0,
    fixedFee_sell: 0,
    description: '',
    id: '',
    endeavor_name: '',
    percentFee_buy: 0,
    fixedFee_buy: 0
  })

  // ** State
  const [update, setUpdate] = useState<boolean>(false)

  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)
  const [IBANBankList, setIBANBankList] = useState<any[]>([])

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClose = () => setConfirmationopen(false)

  const handleEditPricing = (row: ProfilePriceRowType) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
  }
  const handleChange = (event: ChangeEvent<unknown>, value: number) => {
    if (value - 1 >= 0) {
      setPaginationModel(prev => {
        return {
          ...prev,
          page: value - 1
        }
      })
    }
  }

  const handleDelete = (row: ProfilePriceRowType) => {
    setConfirmationopen(true)
    setItem(row)
  }

  const onDeleteSubmit = async () => {
    const rdata = await delete_profileprice({ params: { id: item.id }, pagination: paginationModel })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => handleEditPricing(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton color='error' onClick={() => handleDelete(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
        </Box>
      )
    },
    ...defaultColumns
  ]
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
    const rdata = await export_profileprice(options[index])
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

  const handleToggle = () => {
    setExportOpen(prevOpen => !prevOpen)
  }
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)

  const init = async () => {
    setLoading(true)
    // const rdata = await get_profileprice()
    const cdata = await get_allcurrency()
    setLoading(false)

    // if (rdata.status) {
    //   setData(rdata.data)
    // }
    if (cdata.status) {
      setCurrencyList(cdata.data)
    }

    const rdata_ = await getAvailableDownload(organizationprice)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }

    const rdata_2 = await get_IBAN_ass_list()
    if (rdata_2.status) {
      setIBANBankList(rdata_2.data)
    } else {
    }
  }

  useEffect(() => {
    init()
  }, [])

  const get_data = useCallback(async () => {
    const rdata = await get_profileprice({ pagination: paginationModel })
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel])

  useEffect(() => {
    get_data()
  }, [get_data])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Profile Prices
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box
              sx={{
                p: 5,
                pb: 3,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Button
                sx={{ mb: 2 }}
                variant='contained'
                onClick={() => {
                  handleDialogToggle()
                  setUpdate(false)
                }}
              >
                Add Price
              </Button>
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

            <DataGrid
              autoHeight
              rows={data.data}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box sx={{ mb: 4 }}>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>

      <CreatePrice
        setData={setData}
        item={item}
        update={update}
        handleDialogToggle={handleDialogToggle}
        open={open}
        currencyList={currencyList}
        IBANBankList={IBANBankList}
        pagination={paginationModel}
      />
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
        open={isOpen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description_d'
        onClose={() => setDPOpen(false)}
      >
        <DialogTitle id='alert-dialog-title'>{item?.name}</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description_d'>{item?.description}</DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='success' onClick={() => setDPOpen(false)}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ProfilePrice
