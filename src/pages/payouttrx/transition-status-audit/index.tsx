// ** React Imports
import { forwardRef, useCallback, useEffect, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'

//custom components
import PageHeader from 'src/@core/components/page-header'

//importing actions
import { get_transition } from 'src/_api'
import { useLoading } from 'src/hooks/useAuth'

// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { transitionQueryType } from 'src/_api/transition/type'
import CustomTextField from 'src/@core/components/mui/text-field'
import { Button } from '@mui/material'

interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}

const CustomInput = forwardRef((props: PickerProps, ref) => {
  const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
  const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
  const value = `${startDate}${endDate !== null ? endDate : ''}`

  return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
})

const columns: GridColDef[] = [
  {
    flex: 0.25,
    field: 'pspName',
    minWidth: 300,
    headerName: 'PSP Name'
  },
  {
    flex: 0.25,
    field: 'transactionId',
    minWidth: 300,
    headerName: 'Transaction ID'
  },
  {
    flex: 0.25,
    field: 'previousStatus',
    minWidth: 300,
    headerName: 'Status Changed FROM',
    renderCell: (row: any) => row.previousCheckedDate?.split('.')[0]
  },
  {
    flex: 0.25,
    field: 'currentStatus',
    minWidth: 300,
    headerName: 'Status Changed TO'
  },
  {
    flex: 0.25,
    field: 'previousCheckedDate',
    minWidth: 300,
    headerName: 'Updated At'
  },
  {
    flex: 0.25,
    field: 'createdAt',
    minWidth: 300,
    headerName: 'Created At',
    renderCell: (row: any) => row.createdAt?.split('.')[0]
  }
]

const TransitionComponent = () => {
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  //search querys
  // ** States
  const [query, setQuery] = useState<transitionQueryType>({
    pspName: '',
    transactionId: '',
    previousStatus: '',
    currentStatus: '',
    previousCheckedDate: {
      start: subMonths(new Date(), 1),
      end: new Date()
    },
    createdAt: {
      start: subMonths(new Date(), 1),
      end: new Date()
    }
  })

  // ** State

  const handleInputVal = (event: any) =>
    setQuery({
      ...query,
      [event.target.name]: event.target.value
    })

  const handleDateRangeChange = (dates: any, keyName: string) => {
    const [start, end] = dates
    setQuery({
      ...query,
      [keyName]: {
        start,
        end
      }
    })
  }

  const handleChange = (event?: any, value?: number) => {
    if ((value as number) - 1 >= 0) {
      setPaginationModel(prev => {
        return {
          ...prev,
          page: (value as number) - 1
        }
      })
    }
  }

  const getData = useCallback(async () => {
    setLoading(true)
    const rdata = await get_transition({ pagenation: paginationModel, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel, query.createdAt.end, query.previousCheckedDate.end])

  const resetSearch = async () => {
    setLoading(true)
    const rdata = await get_transition({
      pagenation: paginationModel,
      query: {
        pspName: '',
        transactionId: '',
        previousStatus: '',
        currentStatus: '',
        previousCheckedDate: {
          start: subMonths(new Date(), 1),
          end: new Date()
        },
        createdAt: {
          start: subMonths(new Date(), 1),
          end: new Date()
        }
      }
    })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
    setQuery({
      pspName: '',
      transactionId: '',
      previousStatus: '',
      currentStatus: '',
      previousCheckedDate: {
        start: subMonths(new Date(), 1),
        end: new Date()
      },
      createdAt: {
        start: subMonths(new Date(), 1),
        end: new Date()
      }
    })
  }

  useEffect(() => {
    getData()
  }, [])
  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Transition Status Audit Journal
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid container padding={2} gap={5} justifyContent={'space-between'}>
              <Grid md={1.5} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker'
                    selected={query.previousCheckedDate.start}
                    startDate={query.previousCheckedDate.start}
                    endDate={query.previousCheckedDate.end}
                    onChange={dates => handleDateRangeChange(dates, 'previousCheckedDate')}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={
                      <CustomInput start={query.previousCheckedDate.start} end={query.previousCheckedDate.end} />
                    }
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={1.5} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-pickerCreated'
                    selected={query.createdAt.start}
                    startDate={query.createdAt.start}
                    endDate={query.createdAt.end}
                    onChange={dates => handleDateRangeChange(dates, 'createdAt')}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={<CustomInput start={query.createdAt.start} end={query.createdAt.end} />}
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={2} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.pspName}
                  fullWidth
                  name='pspName'
                  placeholder='PSP Name'
                />
              </Grid>
              <Grid md={2} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.transactionId}
                  fullWidth
                  name='transactionId'
                  placeholder='Transaction ID'
                />
              </Grid>
              <Grid md={2} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.previousStatus}
                  fullWidth
                  name='previousStatus'
                  placeholder='Status Changed FROM'
                />
              </Grid>
              <Grid md={2} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.currentStatus}
                  fullWidth
                  name='currentStatus'
                  placeholder='Status Changed TO'
                />
              </Grid>
              <Grid md={1.5} item sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button sx={{ mb: 2, float: 'left' }} variant='outlined' onClick={() => getData()}>
                  Search
                </Button>
                <Button
                  sx={{ mb: 2 }}
                  variant='outlined'
                  onClick={() => resetSearch()}
                >
                  Clear
                </Button>
              </Grid>
            </Grid>
            <DataGrid
              autoHeight
              rows={data.data.map((row: any, index: number) => ({ ...row, id: index }))}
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
    </>
  )
}

export default TransitionComponent
