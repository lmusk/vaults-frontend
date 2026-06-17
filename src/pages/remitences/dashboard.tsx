// ** MUI Imports
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// ** Next Import
import Link from 'next/link'

// ** MUI Imports
import { styled } from '@mui/material/styles'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

// ** Styled Component Import
import ApexChartWrapper from 'src/@core/styles/libs/react-apexcharts'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'

// ** Demo Components Imports
import ApexBarChart from 'src/views/pages/charts/newApexBarChart'
import ApexDonutChart from 'src/views/pages/charts/ApexDonutChart'
import { useAuth, useLoading } from 'src/hooks/useAuth'
import { useCallback, useEffect, useState } from 'react'
import { getAllCheckout } from 'src/_api'
import InputAdornment from '@mui/material/InputAdornment'

import { CheckoutType } from 'src/configs'
// ** React Imports
import { forwardRef } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'

// ** Custom Component Import
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Third Party Imports
import format from 'date-fns/format'
import addDays from 'date-fns/addDays'
import DatePicker, { ReactDatePickerProps } from 'react-datepicker'

// ** Types
import { DateType } from 'src/types/forms/reactDatepickerTypes'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}


const Home = ({ popperPlacement }: { popperPlacement: ReactDatePickerProps['popperPlacement'] }) => {
  const { user } = useAuth()
  const { setLoading } = useLoading()
  const [created, setCreated] = useState<any[] | undefined>([])
  const [pending, setPending] = useState<any[] | undefined>([])
  const [expired, setExpired] = useState<any[] | undefined>([])
  const [completed, setCompleted] = useState<any[] | undefined>([])
  const [categories, setCategories] = useState<any[] | undefined>([])

  const [endDate, setEndDate] = useState<DateType>(new Date())
  const [startDate, setStartDate] = useState<DateType>(new Date())

  const [bardata, setBardata] = useState({
    categories: [],
    series: [],
    amtseries: []
  })

  const [piedata, setPiedata] = useState({
    COMPLETED: 0,
    CREATED: 0,
    EXPIRED: 0,
    PENDING: 0
  })

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = props.start !== null ? format(props.start, 'MM/dd/yyyy') : ''
    const endDate = props.end !== null ? ` - ${format(props.end, 'MM/dd/yyyy')}` : null

    const value = `${startDate}${endDate !== null ? endDate : ''}`

    return (
      <CustomTextField
        {...props}
        value={value}
        inputRef={ref}
        InputProps={{
          startAdornment: (
            <InputAdornment position='start'>
              <Icon fontSize='1.25rem' icon='tabler:calendar-event' />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position='end'>
              <Icon fontSize='1.25rem' icon='tabler:chevron-down' />
            </InputAdornment>
          )
        }}
      />
    )
  })

  const handleOnChange = (dates: any) => {
    const [start, end] = dates
    setStartDate(start)
    setEndDate(end)
  }

  const init = useCallback(async () => {
    if (user) {
      setLoading(true)
      const rdata = await getAllCheckout({ startDate, endDate })
      setLoading(false)
      if (rdata.status) {
        setBardata(rdata.data.bar)
        setPiedata(rdata.data.pie)
        // const data = rdata.data
        // const categories: any[] = []
        // const created: any[] = []
        // const pending: any[] = []
        // const expired: any[] = []
        // const completed: any[] = []

        // data.forEach((item: any) => {
        //   const date = new Date(item.updatedAt).toISOString().split('T')[0] // Get the date part
        //   if (!categories.includes(date)) {
        //     categories.push(date)
        //   }

        //   switch (item.status) {
        //     case 'CREATED':
        //       created.push({ x: date, y: item.amount })
        //       break
        //     case 'PENDING':
        //       pending.push({ x: date, y: item.amount })
        //       break
        //     case 'EXPIRED':
        //       expired.push({ x: date, y: item.amount })
        //       break
        //     case 'COMPLETED':
        //       completed.push({ x: date, y: item.amount })
        //       break
        //     default:
        //       break
        //   }
        // })

        // setCreated(created)
        // setPending(pending)
        // setExpired(expired)
        // setCompleted(completed)
        // setCategories(categories)
      }
    }
  }, [user, startDate, endDate])

  useEffect(() => {
    init()
  }, [init])

  return (
    <ApexChartWrapper>
      <DatePickerWrapper>
        <Grid>
          <DatePicker
            selectsRange
            endDate={endDate}
            id='apexchart-bar'
            selected={startDate}
            startDate={startDate}
            onChange={handleOnChange}
            placeholderText='Click to select a date'
            customInput={<CustomInput start={startDate as Date | number} end={endDate as Date | number} />}
          />
        </Grid>
        <Grid container sx={{ marginTop: '10px', gap:'10px', justifyContent: 'center' }}>
          <Grid item md={5} xs={12} >

            <ApexDonutChart piedata={piedata} />
          </Grid>
          <Grid item md={6} xs={12}>
            {
              bardata.categories.length ?
                <ApexBarChart bardata={bardata} /> : null
            }
          </Grid>
        </Grid>
      </DatePickerWrapper>
    </ApexChartWrapper>
  )
}

export default Home
