// ** React Imports
import { ChangeEvent, forwardRef, Fragment, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import { Box, Button, Card, Dialog, DialogContent, DialogTitle, Grid, Typography } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

import { get_audit } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'
import dayjs from 'dayjs'
import { AuditRowType } from 'src/_api/audit/type'

// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import CustomTextField from 'src/@core/components/mui/text-field'
import { Stack } from '@mui/system'

interface CellType {
  row: AuditRowType
}

interface PickerProps {
  label?: string
  end: Date
  start: Date
}

const CustomInput = forwardRef((props: PickerProps, ref) => {
  const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
  const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
  const value = `${startDate}${endDate !== null ? endDate : ''}`
  return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
})

const defaultColumns: GridColDef[] = [
  {
    flex: 0.25,
    field: 'eventType',
    minWidth: 200,
    headerName: 'Event Type',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.eventType}</Typography>
  },
  {
    flex: 0.25,
    field: 'description',
    minWidth: 200,
    headerName: 'Event Description',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.description}</Typography>
  },
  {
    flex: 0.25,
    field: 'userID',
    minWidth: 200,
    headerName: 'UI Login ID',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.userId.email}</Typography>
  },
  {
    flex: 0.25,
    field: 'loginIP',
    minWidth: 200,
    headerName: 'Login IP Address',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.loginIP}</Typography>
  },
  {
    flex: 0.25,
    field: 'changedFrom',
    minWidth: 200,
    headerName: 'Changed From',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.changedFrom}</Typography>
  },
  {
    flex: 0.25,
    field: 'changedTo',
    minWidth: 200,
    headerName: 'Changed To',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.changedTo}</Typography>
  },
  {
    flex: 0.25,
    field: 'platform',
    minWidth: 200,
    headerName: 'Platform',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.platform}</Typography>
  },
  {
    flex: 0.25,
    field: 'device',
    minWidth: 200,
    headerName: 'Device',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.device}</Typography>
  },
  {
    flex: 0.25,
    field: 'createdAt',
    minWidth: 200,
    headerName: 'Created TimeStamp',
    renderCell: ({ row }: CellType) => (
      <Typography sx={{ color: 'text.secondary' }}>{dayjs(row?.createdAt).format('DD-MMM-YYYY hh:mm::ss')}</Typography>
    )
  }
]

const Audit = () => {
  // ** State

  const { setLoading } = useContext(LoadingContext)

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [selectedRow, setSelectedRow] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [query, setQuery] = useState({
    eventType: '',
    description: '',
    userID: '',
    loginIP: '',
    createdAtFrom: subMonths(new Date(), 1),
    createdAtTo: new Date()
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const handleInput = (e: any) => setQuery({ ...query, [e.target.name]: e.target.value })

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
  const handleRowClick = (params: any) => {
    setSelectedRow(params.row) // Capture the clicked row data
    setIsModalOpen(true) // Open the modal
  }

  const init = async () => {
    setLoading(true)
    const rdata = await get_audit({ pagination: paginationModel, query })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }

  const resetQuery = async () => {
    setQuery({
      eventType: '',
      description: '',
      userID: '',
      loginIP: '',
      createdAtFrom: subMonths(new Date(), 1),
      createdAtTo: new Date()
    })
    setLoading(true)
    const rdata = await get_audit({
      pagination: paginationModel,
      query: {
        eventType: '',
        description: '',
        userID: '',
        loginIP: '',
        createdAtFrom: subMonths(new Date(), 1),
        createdAtTo: new Date()
      }
    })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }

  type RecursiveObject = {
    [key: string]: string | number | RecursiveObject | RecursiveObject[] // Add more types if necessary
  }
  const renderLogData = (changedData: string): JSX.Element[] | null | string => {
    const getItemFromArray = (arr: any[]) => {
      if (typeof arr[0] === 'string') return arr.join(', ')
      else if (typeof arr[0] === 'object') return arr[0]
      else return {}
    }
    const renderItem = (item: RecursiveObject, keyPrefix: string = ''): JSX.Element[] =>
      Object.entries(item)
        .filter(([fk, fv]) => fv !== '' && fk !== '_id' && fk !== '__v' && fv !== null && !fk.startsWith('$'))
        .map(([key, value], index) => {
          let value_ = value
          try {
            value_ = JSON.parse(value as string)
          } catch (error) {
            value_ = value
          }
          const fullKey = `${keyPrefix}${key}`
          // Check if value is an object and not null or an array of objects
          if (typeof value_ === 'object' && (!(value_ instanceof Array) || typeof value_[0] === 'object')) {
            return (
              <Grid container key={`${fullKey}_${index}`} style={{ marginBottom: '8px', paddingLeft: '20px' }}>
                <Grid item xs={12}>
                  <strong>{key}:</strong> {renderItem(value_ as RecursiveObject, `${fullKey}.`)}
                </Grid>
              </Grid>
            )
          } else {
            return (
              <Fragment key={`$_${index}`}>
                {new Array((fullKey.split('.').length - 1) * 8).fill(0).map((_, i) => (
                  <Fragment key={i}>&nbsp;</Fragment>
                ))}
                <Grid container style={{ marginBottom: '8px' }}>
                  <Grid item xs={6}>
                    {key}
                  </Grid>
                  <Grid item xs={6} style={{ fontWeight: 'bold' }}>
                    {typeof value_ === 'object' ? JSON.stringify(value_) : value_.toString()}
                  </Grid>
                </Grid>
              </Fragment>
            )
          }
        })
    let changedDataObj: RecursiveObject
    try {
      changedDataObj = JSON.parse(changedData)
    } catch (error) {
      return changedData
    }
    return renderItem(changedDataObj)
  }

  useEffect(() => {
    init()
  }, [paginationModel, query.createdAtTo])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                System Audit
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid container pt={10} pl={3} display='flex' justifyContent={'space-between'}>
              <Grid md={2} pr={10} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker'
                    selected={query.createdAtFrom}
                    startDate={query.createdAtFrom}
                    endDate={query.createdAtTo}
                    onChange={(dates: any) => {
                      const [start, end] = dates
                      setQuery({ ...query, createdAtFrom: start, createdAtTo: end })
                    }}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={<CustomInput start={query.createdAtFrom as Date} end={query.createdAtTo as Date} />}
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={2} pr={10} item>
                <CustomTextField
                  onKeyDown={(e: any) => {
                    if (e.which == 13) init()
                  }}
                  fullWidth
                  sx={{ mb: 4 }}
                  onChange={handleInput}
                  placeholder={'Event Type'}
                  value={query.eventType}
                  name={'eventType'}
                />
              </Grid>
              <Grid md={2} pr={10} item>
                <CustomTextField
                  onKeyDown={(e: any) => {
                    if (e.which == 13) init()
                  }}
                  fullWidth
                  sx={{ mb: 4 }}
                  onChange={handleInput}
                  placeholder={'Event Description'}
                  value={query.description}
                  name={'description'}
                />
              </Grid>
              <Grid md={2} pr={10} item>
                <CustomTextField
                  onKeyDown={(e: any) => {
                    if (e.which == 13) init()
                  }}
                  fullWidth
                  sx={{ mb: 4 }}
                  onChange={handleInput}
                  placeholder={'UI Login ID'}
                  value={query.userID}
                  name={'userID'}
                />
              </Grid>
              <Grid md={2} pr={10} item>
                <CustomTextField
                  onKeyDown={(e: any) => {
                    if (e.which == 13) init()
                  }}
                  fullWidth
                  sx={{ mb: 4 }}
                  onChange={handleInput}
                  placeholder={'Login IP Address'}
                  value={query.loginIP}
                  name={'loginIP'}
                />
              </Grid>
              <Grid md={2} pr={10} item>
                <Button sx={{ mb: 2, float: 'left', ml: 4 }} variant='outlined' onClick={() => init()}>
                  Search
                </Button>
                <Button sx={{ mb: 2, float: 'left', mr: 'auto', ml: 4 }} variant='outlined' onClick={resetQuery}>
                Clear
                </Button>
              </Grid>
            </Grid>
            <DataGrid
              autoHeight
              rows={data.data.map((item: any, index) => ({ ...item, id: index }))}
              columns={defaultColumns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
              onRowClick={handleRowClick}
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
            Detail of Audit
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ mb: 5 }}>
          {selectedRow && (
            <Stack gap={3} sx={{ mt: 2 }}>
              <Grid container>
                <Grid item xs={4}>
                  Event Type
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.eventType}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Event Description
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.description}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  UI Login ID
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.userId?.email}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Login IP Address
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.loginIP}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Changed From
                </Grid>
                <Grid item xs={8}>
                  {renderLogData(selectedRow.changedFrom)}
                </Grid>
              </Grid>
              <hr />
              <Grid container>
                <Grid item xs={4}>
                  Changed To
                </Grid>
                <Grid item xs={8}>
                  {renderLogData(selectedRow.changedTo)}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Platform
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.platform}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Device
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.device}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Created At
                </Grid>
                <Grid item xs={8}>
                  {dayjs(selectedRow?.createdAt).format('DD-MMM-YYYY hh:mm::ss')}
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

export default Audit
