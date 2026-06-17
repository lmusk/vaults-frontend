// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import { useTheme } from '@mui/material/styles'
import CardHeader from '@mui/material/CardHeader'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'

// ** Third Party Imports
import { ApexOptions } from 'apexcharts'

// ** Custom Components Import
import Icon from 'src/@core/components/icon'
import OptionsMenu from 'src/@core/components/option-menu'
import CustomAvatar from 'src/@core/components/mui/avatar'
import ReactApexcharts from 'src/@core/components/react-apexcharts'
import { Grid } from '@mui/material'
import PageHeader from 'src/@core/components/page-header'

// ** individual external files
import { getData } from 'src/_api/remiDashboard'
import { Stack } from '@mui/system'
import { useCallback, useEffect, useState } from 'react'
import { get_allcurrency } from 'src/_api'

interface DataType {
  title: string
  amount: string
  trendDiff: number
  trend?: 'positive' | 'negative'
}

const series = [
  { data: [2000, 2000, 4000, 4000, 3050, 3050, 2050, 2050, 3050, 3050, 4700, 4700, 2750, 2750, 5700, 5700] }
]

const data: DataType[] = [
  {
    title: 'Donates',
    trend: 'negative',
    amount: '$756.26',
    trendDiff: 139.34
  },
  {
    title: 'Podcasts',
    trendDiff: 576.24,
    amount: '$2,207.03'
  }
]

const remiDashboard = () => {
  // ** Hook
  const [dashInfo, setDashInfo] = useState<{ currencyType: string; totalAmount: number }[]>([
    { currencyType: '', totalAmount: 0 }
  ])
  const [allCurrency, setAllcurrency] = useState<{ label: string }[]>([{ label: '' }])
  const theme = useTheme()

  const options: ApexOptions = {
    chart: {
      parentHeightOffset: 0,
      toolbar: { show: false },
      sparkline: { enabled: true }
    },
    tooltip: { enabled: false },
    dataLabels: { enabled: false },
    stroke: {
      width: 4,
      curve: 'straight'
    },
    fill: {
      type: 'gradient',
      gradient: {
        opacityTo: 0,
        opacityFrom: 1,
        shadeIntensity: 1,
        stops: [0, 100],
        colorStops: [
          [
            {
              offset: 0,
              opacity: 0.4,
              color: theme.palette.warning.main
            },
            {
              offset: 100,
              opacity: 0.1,
              color: theme.palette.background.paper
            }
          ]
        ]
      }
    },
    theme: {
      monochrome: {
        enabled: true,
        shadeTo: 'light',
        shadeIntensity: 1,
        color: theme.palette.warning.main
      }
    },
    grid: {
      show: false,
      padding: {
        top: 14,
        right: 5,
        bottom: 22
      }
    },
    xaxis: {
      labels: { show: false },
      axisTicks: { show: false },
      axisBorder: { show: false }
    },
    yaxis: { show: false }
  }

  const init = useCallback(async () => {
    const result = await getData()
    setDashInfo(result.data)
  }, [])

  useEffect(() => {
    init()
  }, [])

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <PageHeader
          title={
            <Typography variant='h4' sx={{ mb: 1 }}>
              Remittance Dashboard
            </Typography>
          }
          subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
        />
      </Grid>
      <Grid item xs={12}>
        <Stack sx={{ mb: 6 }} flexDirection='row' justifyContent='space-between'>
          <Grid item md={4}>
            <Card>
              <CardHeader sx={{ textAlign: 'center' }} title='Total GTV' />
              <CardContent sx={{ textAlign: 'center' }}>
                (Last 10 days)
                <br />
                USD: 00.00.000.00
                <br />
                AED: 00.00.000.00
                <br />
                IDR: 00.00.000.00
              </CardContent>
            </Card>
          </Grid>
          <Grid item md={4}>
            <Card>
              <CardHeader sx={{ textAlign: 'center' }} title='Successful Transactions' />
              <CardContent sx={{ textAlign: 'center' }}>
                (Last 10 days)
                <br />
                USD: {dashInfo.find(item => item.currencyType == 'USD')?.totalAmount ?? 0}
                <br />
                AED: {dashInfo.find(item => item.currencyType == 'AED')?.totalAmount ?? 0}
                <br />
                IDR: {dashInfo.find(item => item.currencyType == 'IDR')?.totalAmount ?? 0}
              </CardContent>
            </Card>
          </Grid>
        </Stack>
        <Card>
          <CardHeader
            title='Project Status'
            action={
              <OptionsMenu
                options={['Share', 'Refresh', 'Update']}
                iconButtonProps={{ size: 'small', sx: { color: 'text.disabled' } }}
              />
            }
          />
          <CardContent sx={{ pb: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <CustomAvatar skin='light' color='warning' variant='rounded' sx={{ mr: 3, width: 34, height: 34 }}>
                <Icon icon='tabler:currency-dollar' />
              </CustomAvatar>
              <Box
                sx={{
                  rowGap: 1,
                  columnGap: 4,
                  width: '100%',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography variant='h6'>$4,3742</Typography>
                  <Typography variant='body2' sx={{ color: 'text.disabled' }}>
                    Your Earnings
                  </Typography>
                </Box>
                <Typography sx={{ fontWeight: 500, color: 'success.main' }}>+10.2%</Typography>
              </Box>
            </Box>
            <ReactApexcharts type='area' height={254} series={series} options={options} />
            {data.map((item: DataType, index: number) => (
              <Box
                key={index}
                sx={{
                  rowGap: 1,
                  columnGap: 4,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  mb: index !== data.length - 1 ? 4 : undefined
                }}
              >
                <Typography variant='h6'>{item.title}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography sx={{ mr: 4, color: 'text.secondary' }}>{item.amount}</Typography>
                  <Typography
                    sx={{ fontWeight: 500, color: `${item.trend === 'negative' ? 'error' : 'success'}.main` }}
                  >
                    {`${item.trend === 'negative' ? '-' : '+'}${item.trendDiff}`}
                  </Typography>
                </Box>
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default remiDashboard
