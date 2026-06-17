// ** React Imports
import { ChangeEvent, SyntheticEvent, useEffect, useRef, useState } from 'react'
// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DataGrid, GRID_CHECKBOX_SELECTION_FIELD, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import { MenuItem, Stack, useTheme } from '@mui/material'

// ** Icon Imports
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'

import { getNames, getCodes, getName, getCode } from 'country-list'

import { useLoading } from 'src/hooks/useAuth'

//indivaidualy external file.
import {
  getRemitPro_senders,
  addRemitPro_senders,
  editRemitPro_senders,
  getPSPnamesRemitPro,
  get_idTypes,
  get_countries,
  get_provinces,
  get_cities,
  get_suburbs,
  get_areas
} from 'src/_api/payouttrx'
import { payouttrxRowType_RemitPro_Sender, payouttrxRowType_RemitPro_Sender_ } from 'src/types/apps/payouttrxTypes'
import { apidomain, payouttrx } from 'src/configs'
import { ThemeColor } from 'src/@core/layouts/types'

interface StatusType {
  [key: string]: ThemeColor
}


const GENDER = [ 'MALE', 'FEMALE']

const labels: any = {
  pspName: 'PSP Name',
  idType: 'ID Type',
  idNumber: 'ID Number',
  firstName: 'First Name',
  lastName: 'Last Name',
  gender: 'Gender',
  dateOfBirth: 'Date of Birth',
  placeOfBirth: 'Place of Birth',
  countryId: 'Select Country',
  provinceId: 'Select Province',
  cityId: 'Select City',
  suburbId: 'Select Suburb',
  areaId: 'Select Area',
  postCode: 'Post Code',
  address: 'Address',
  domicileCountryId: 'Select Domicile Country',
  domicileProvinceId: 'Select Domicile Province',
  domicileCityId: 'Select Domicile City',
  domicilePostCode: 'Domicile Post Code',
  domicileAddress: 'Domicile Address',
  phone: 'Phone Number',
  nationality: 'Select Nationality',
  email: 'Email',
  idPublicationDate: 'Id Publication Date',
  validUntilDate: 'Date till Valid'
}

interface CellType {
  row: payouttrxRowType_RemitPro_Sender_
}

const defaultValues: payouttrxRowType_RemitPro_Sender = {
  pspName: '',
  idType: '',
  idNumber: '',
  firstName: '',
  lastName: '',
  gender: '',
  dateOfBirth: '',
  placeOfBirth: '',
  countryId: '',
  provinceId: '',
  cityId: '',
  suburbId: '',
  areaId: '',
  postCode: '',
  address: '',
  domicileCountryId: '',
  domicileProvinceId: '',
  domicileCityId: '',
  domicilePostCode: '',
  domicileAddress: '',
  phone: '',
  nationality: '',
  email: '',
  idPublicationDate: '',
  validUntilDate: ''
}

const PayoutTrxDigit9 = () => {
  // ** States
  const theme = useTheme()
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [open, setOpen] = useState<boolean>(false)

  const [curAndNameAll, setCurAndNameAll] = useState<any[]>([])
  const [idTypes, setIDTypes] = useState<any[]>([])
  const [countries, setCountries] = useState<any[]>([])
  const [provinces, setProvinces] = useState<any[]>([])
  const [domicileProvinces, setDocimileProvinces] = useState<any[]>([])
  const [cities, setCities] = useState<any[]>([])
  const [domicileCities, setDocimileCities] = useState<any[]>([])
  const [suburbs, setSuburbs] = useState<any[]>([])
  const [areas, setAreas] = useState<any[]>([])

  const [selectedRow, setSelectedRow] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [rowId, setRowId] = useState<string>('')

  const val: any = Object.keys(defaultValues).reduce((pre: any, key: string) => {
    return {
      ...pre,
      [key]: yup.string().required()
    }
  }, {})
  const schema = yup.object().shape(val)

  const handleDialogToggle = () => {
    // Object.keys(defaultValues).forEach(key => setValue(key as keyof payouttrxDigitRowType, ''))
    setOpen(!open)
  }

  const handleAddressDropdown = async (id: string, key: string) => {
    setLoading(true)
    if (key == 'countryId' || key == 'domicileCountryId') {
      const rdata = await get_provinces(id)
      if (rdata.status) {
        if (key == 'countryId') setProvinces(rdata.data)
        else setDocimileProvinces(rdata.data)
      }
    } else if (key == 'provinceId' || key == 'domicileProvinceId') {
      const rdata = await get_cities(id)
      if (rdata.status) {
        if (key == 'provinceId') setCities(rdata.data)
        else setDocimileCities(rdata.data)
      }
    } else if (key == 'cityId') {
      const rdata = await get_suburbs(id)
      if (rdata.status) {
        setSuburbs(rdata.data)
      }
    } else if (key == 'suburbId') {
      const rdata = await get_areas(id)
      if (rdata.status) {
        setAreas(rdata.data)
      }
    }
    setLoading(false)
  }

  const handleProvinces = async (countryId: string, key: string) => {
    setLoading(true)
    const rdata = await get_provinces(countryId)
    setLoading(false)
    if (rdata.status) {
      if (key == 'countryId') setProvinces(rdata.data)
      else setDocimileProvinces(rdata.data)
    }
  }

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
  } = useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

  const onSubmit = async (data: payouttrxRowType_RemitPro_Sender) => {
    setLoading(true)
    let rdata
    if (rowId.length > 0) {
      data._id = rowId
      rdata = await editRemitPro_senders(data)
    } else {
      let pspType = curAndNameAll.find((pspListItem) => pspListItem.name === data.pspName)?.integrationType

      const { integrationType, ...rest } = data

      rdata = await addRemitPro_senders({...rest, integrationType: pspType})
    } 
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully created.')
      init()
    } else {
      toast.error(rdata.data && rdata.data.message ? rdata.data.message : 'Error')
    }
    handleDialogToggle()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.2,
      field: 'senderId',
      minWidth: 200,
      headerName: 'Sender ID',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.senderId}</Typography>
    },
    {
      flex: 0.2,
      field: 'pspName',
      minWidth: 200,
      headerName: 'PSP Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.pspName}</Typography>
    },
    {
      flex: 0.2,
      field: 'idType',
      minWidth: 200,
      headerName: 'ID Type',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.idType}</Typography>
    },
    {
      flex: 0.2,
      field: 'idNumber',
      minWidth: 280,
      headerName: 'ID Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.idNumber}</Typography>
    },
    {
      flex: 0.2,
      field: 'firstName',
      minWidth: 200,
      headerName: 'First Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.firstName}</Typography>
    },
    {
      flex: 0.2,
      field: 'lastName',
      minWidth: 200,
      headerName: 'Last Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.lastName}</Typography>
    },
    {
      flex: 0.2,
      field: 'gender',
      minWidth: 200,
      headerName: 'Gender',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.gender}</Typography>
    },
    {
      flex: 0.2,
      field: 'createdAt',
      minWidth: 200,
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.createdAt?.split('T')[0]}</Typography>
      )
    }
  ]

  const init = async () => {
    setLoading(true)
    const rdata = await getRemitPro_senders({ pagenation: paginationModel })
    const pdata = await getPSPnamesRemitPro()
    const idData = await get_idTypes()
    const cdata = await get_countries()

    setRowId('')

    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
    if (pdata.status) {
      setCurAndNameAll(pdata.data)
    }
    if (idData.status) {
      setIDTypes(idData.data)
    }
    if (cdata.status) {
      setCountries(cdata.data)
    }
  }

  useEffect(() => {
    init()
  }, [paginationModel])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h3' sx={{ mb: 1 }}>
                Payout TRX - RemitPro - Sender List
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}>IDR to IDR</Typography>}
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
                }}
              >
                Create Sender
              </Button>
            </Box>
            <DataGrid
              autoHeight
              rows={data.data.map((row: payouttrxRowType_RemitPro_Sender_, index) => ({ ...row, id: index }))}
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
      >
        <DialogTitle id='alert-dialog-title'>Add Payout TRX</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name='pspName'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  select
                  value={value}
                  sx={{ mb: 4 }}
                  label='PSP Name'
                  onChange={onChange}
                  placeholder='PSP Name'
                  error={Boolean(errors['pspName'])}
                  {...(errors['pspName'] && {
                    helperText: errors['pspName']?.message
                  })}
                >
                  {curAndNameAll.map((em: any, index: number) => (
                    <MenuItem key={index} value={em.name} style={{ textTransform: 'capitalize' }}>
                      {em.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            />

            {Object.keys(defaultValues).map(
              (key: string) =>
                key !== 'pspName' &&
                key !== 'senderCustomer' && (
                  <Controller
                    key={key}
                    name={key as keyof payouttrxRowType_RemitPro_Sender}
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        select={
                          key == 'idType' ||
                          key == 'gender' ||
                          key == 'countryId' ||
                          key == 'domicileCountryId' ||
                          key == 'provinceId' ||
                          key == 'domicileProvinceId' ||
                          key == 'cityId' ||
                          key == 'domicileCityId' ||
                          key == 'suburbId' ||
                          key == 'areaId' ||
                          key == 'nationality'
                        }
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        type={(key === 'idPublicationDate' || key === 'dateOfBirth' || key == 'validUntilDate') ? 'date' : 'text'}
                        label={labels[key as keyof payouttrxRowType_RemitPro_Sender]}
                        onChange={e => {
                          onChange(e.target.value)
                          handleAddressDropdown(e.target.value, key)
                        }}
                        placeholder={labels[key as keyof payouttrxRowType_RemitPro_Sender]}
                        error={Boolean(errors[key as keyof payouttrxRowType_RemitPro_Sender])}
                        {...(errors[key as keyof payouttrxRowType_RemitPro_Sender] && {
                          helperText: errors[key as keyof payouttrxRowType_RemitPro_Sender]?.message
                        })}
                      >
                        {key == 'idType' &&
                          idTypes.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.code} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'gender' &&
                          GENDER.map((em: string, index: number) => (
                            <MenuItem key={index} value={em} style={{ textTransform: 'capitalize' }}>
                              {em}
                            </MenuItem>
                          ))}
                        {(key == 'countryId' || key == 'domicileCountryId') &&
                          countries.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'provinceId' &&
                          provinces.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'domicileProvinceId' &&
                          domicileProvinces.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'cityId' &&
                          cities.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'domicileCityId' &&
                          domicileCities.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'suburbId' &&
                          suburbs.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'areaId' &&
                          areas.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                          {key == 'nationality' &&
                          getNames().map((item, index: number) => (
                            <MenuItem key={index} value={getCode(item)}>
                              {item}
                            </MenuItem>
                          ))}
                      </CustomTextField>
                    )}
                  />
                )
            )}

            <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
              <Button type='submit' variant='contained'>
                Add Remittance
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
      <Dialog open={isModalOpen} fullWidth maxWidth='md' onClose={() => setIsModalOpen(false)}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            Detail
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ mb: 5 }}>
          {selectedRow && (
            <Stack gap={3} sx={{ mt: 2 }}>
              <Grid container>
                <Grid item xs={4}>
                  Transaction Number
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.transaction_ref_number}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Payout Status At
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.updatedAt?.split('.')[0]}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  PSP Name
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.pspName}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Status
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.status}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Sub Status
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.substatus}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Sending Amount
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.sendingAmount}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank ISO Code
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bank_iso_code}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  IBAN
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bank_iban}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Request Ip
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.request_ip}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Created At
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.createdAt?.split('.')[0]}
                </Grid>
              </Grid>
              {/* Add more fields here if needed */}
            </Stack>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

export default PayoutTrxDigit9
