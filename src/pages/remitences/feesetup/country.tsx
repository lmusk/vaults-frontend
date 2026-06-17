// ** React Imports
import { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import { FormControlLabel, MenuItem, Switch, Stack, Button, DialogContentText, DialogActions } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import toast from 'react-hot-toast'
import { LoadingContext } from 'src/context/LoadingContext'
// ** API Imports
import { get_feecountrylist, delete_feecountry, create_feecountry } from 'src/_api'
import { KYCSTATUSType, pageSizeOptions } from 'src/configs'

import codes from 'country-calling-code';


interface IBANGroupItem {
  id: string
  name: string
}

interface CellType {
  row: IBANGroupItem
}

const colors: any = {
  [KYCSTATUSType.pending]: 'info',
  [KYCSTATUSType.approved]: 'success',
  [KYCSTATUSType.resubmit]: 'error'
}

const defaultColumns: GridColDef[] = [
  {
    flex: 0.1,
    field: 'name',
    minWidth: 200,
    headerName: 'Country name',
    renderCell: ({ row }: CellType) => (
      <CustomChip
        rounded
        skin='light'
        size='small'
        label={row.name}
        color={colors[row.name]}
        sx={{ textTransform: 'capitalize' }}
      />
    )
  }
]
const FeesCountry = () => {
  // ** State

  const { setLoading } = useContext(LoadingContext)
  const [ibanGroupItem, setIBANGroupItem] = useState<IBANGroupItem>({
    id: '',
    name: ''
  })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [countryname, setCountryname] = useState(codes[0].country)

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
  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [openadd, setOpenadd] = useState<boolean>(false)

  const handleDeleteManage = (row: IBANGroupItem) => {
    handleDialogToggle()
    setIBANGroupItem(row)
  }

  const handleDialogToggle = () => {
    setOpen(!open)
  }

  const handleAddDialogToggle = () => {
    setOpenadd(!openadd)
  }

  const createGroup = async () => {
    const rdata = await create_feecountry({ param:{name: countryname}, pagination:paginationModel })
    if (rdata.status) {
      setOpenadd(!openadd)
      toast.success('successfully created.')
      setData(rdata.data)
    } else {
    }
  }

  const deleteGroup = async () => {
    const rdata = await delete_feecountry({ _id: ibanGroupItem.id, pagination:paginationModel })
    if (rdata.status) {
      setOpen(!open)
      toast.success('successfully deleted.')
      setData(rdata.data)
    } else {
    }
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
          <IconButton color='error' onClick={() => handleDeleteManage(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
        </Box>
      )
    },

    ...defaultColumns
  ]

  const init = useCallback(async () => {
    setLoading(true)
    const rdata = await get_feecountrylist({ pagination: paginationModel })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel])

  useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <Stack direction='row'>
            <PageHeader
              title={
                <Typography variant='h4' sx={{ mb: 1 }}>
                  Fees Setup
                </Typography>
              }
              subtitle={<Typography sx={{ color: 'text.secondary' }}>Country List for Service</Typography>}
            />
            <Button type='button' variant='contained' onClick={handleAddDialogToggle}>
              Create
            </Button>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box display={'flex'} sx={{ padding: '0.5rem' }}>
              <Stack display={'flex'}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: 'flex' }}
                  onChange={e => {
                    setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value) })
                  }}
                >
                  {pageSizeOptions &&
                    pageSizeOptions.map((item: any, i) => (
                      <MenuItem value={item} key={i}>
                        {item}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Stack>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
            <DataGrid
              autoHeight
              rows={data.data}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box display={'flex'} sx={{ padding: '0.5rem' }}>
              <Stack display={'flex'}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: 'flex' }}
                  onChange={e => {
                    setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value) })
                  }}
                >
                  {pageSizeOptions &&
                    pageSizeOptions.map((item: any, i) => (
                      <MenuItem value={item} key={i}>
                        {item}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Stack>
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
        maxWidth='md'
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={handleDialogToggle}
        open={open}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>It will be deleted from DB</DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={handleDialogToggle}>
            Disagree
          </Button>
          <Button color='success' onClick={deleteGroup}>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog  maxWidth='md' onClose={handleAddDialogToggle} open={openadd}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3'>
            {'Create'}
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
              mb: 4,
              mx: 'auto',
              width: '100%',
              // maxWidth: 360,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <Grid sx={{ width: '100%' }}>
              <CustomTextField
                select
                fullWidth
                value={countryname}
                label='Select A Country'
                onChange={e => {
                  setCountryname(e.target.value)
                }}
              >
                {codes.map((item: any) => (
                  <MenuItem key={item.country} value={item.country}>
                    {item.country}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
          </Box>
          <Box className='demo-space-x' sx={{ justifyContent: 'center', display: 'flex' }}>
            <Button type='submit' variant='contained' onClick={createGroup}>
              Create
            </Button>
            <Button
              type='reset'
              variant='tonal'
              color='secondary'
              onClick={() => {
                handleAddDialogToggle()
              }}
            >
              Cancel
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default FeesCountry
