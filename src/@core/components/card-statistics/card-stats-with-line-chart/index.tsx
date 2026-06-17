// ** MUI Imports
import Card from '@mui/material/Card'
import { useTheme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'

// ** Type Imports
import { ApexOptions } from 'apexcharts'
import { CardStatsWithAreaChartProps } from 'src/@core/components/card-statistics/types'

// ** Custom Component Imports
import Icon from 'src/@core/components/icon'
import CustomAvatar from 'src/@core/components/mui/avatar'
import ReactApexcharts from 'src/@core/components/react-apexcharts'

const CardStatsWithLineChart = (props: CardStatsWithAreaChartProps) => {
  // ** Props
  const {
    sx,
    stats,
    title,
    avatarIcon,
    chartSeries,
    chartDataTime,
    avatarSize = 30,
    chartColor = 'primary',
    avatarColor = 'primary',
    avatarIconSize = '1.625rem'
  } = props

  // ** Hook
  const theme = useTheme()

  const options: ApexOptions = {
    chart: {
      toolbar: { show: false },
      sparkline: { enabled: false }
    },
    markers: {
      size: 0
    },
    stroke: {
      width: 2.5,
    },
    theme: {
      monochrome: {
        enabled: true,
        shadeTo: 'light',
        shadeIntensity: 1,
        color: theme.palette[chartColor].main
      }
    },
    xaxis: {
      labels: { show: false },
      axisTicks: { show: false },
      axisBorder: { show: false }
    },
    yaxis: { 
      labels: { show: true },
      show: true,
      showAlways: true
    },
    tooltip: {
      enabled: true,
      shared: true,
      custom: function({ series, seriesIndex, dataPointIndex, w }) {
        // Get the timestamp from the x-axis (datetime in UNIX timestamp format)
        const date = chartDataTime ? chartDataTime[dataPointIndex] : new Date(); // Convert to JavaScript Date object (milliseconds)
        
        // Format the date
        const formattedDate = date.toLocaleString(); // You can adjust this format as needed
  
        // Get the value at the current data point
        const value = series[seriesIndex][dataPointIndex];
  
        // Return the tooltip content
        return `
          <div>
            <strong>Date:</strong> ${formattedDate}<br>
            <strong>Value:</strong> ${value}
          </div>
        `;
      }
    }
  }

  return (
    <Stack sx={{ ...sx }}>
      <CardContent
        sx={{ p: 0, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}
      >
        <CustomAvatar skin='light' color={avatarColor} sx={{ mr: 2.5, width: avatarSize, height: avatarSize }}>
          <Icon icon={avatarIcon} fontSize={avatarIconSize} />
        </CustomAvatar>
        <Stack>
          <Typography variant='h5'>{stats}</Typography>
          <Typography variant='body2'>{title}</Typography>
        </Stack>
      </CardContent>
      <ReactApexcharts type='line' options={options} series={chartSeries} />
    </Stack>
  )
}

export default CardStatsWithLineChart
