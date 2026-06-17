// ** MUI Imports
import Card from '@mui/material/Card'
import { useTheme } from '@mui/material/styles'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'

// ** Third Party Imports
import { ApexOptions } from 'apexcharts'

// ** Component Import
import ReactApexcharts from 'src/@core/components/react-apexcharts'
import { CheckoutType } from 'src/configs'

const donutColors = {
  series1: '#fdd835',
  series2: '#00d4bd',
  series3: '#826bf8',
  series4: '#1FD5EB',
  // series5: '#ffa1a1'
}

const ApexDonutChart = ({ piedata }: { piedata: any }) => {
  // ** Hook
  const theme = useTheme()

  const options: ApexOptions = {
    stroke: { width: 0 },
    labels: [CheckoutType.completed, CheckoutType.created, CheckoutType.expired, CheckoutType.pending],
    colors: [donutColors.series3, donutColors.series2, donutColors.series1, donutColors.series4],
    dataLabels: {
      enabled: true,
      formatter: (val: string) => `${parseInt(val, 10)}%`
    },
    legend: {
      position: 'bottom',
      markers: { offsetX: -3 },
      labels: { colors: theme.palette.text.secondary },
      itemMargin: {
        vertical: 3,
        horizontal: 10
      }
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            name: {
              fontSize: '1.2rem'
            },
            value: {
              fontSize: '1.2rem',
              color: theme.palette.text.secondary,
              formatter: (val: string) => `${parseInt(val, 10)}`
            },
            total: {
              show: true,
              fontSize: '1.2rem',
              label: CheckoutType.completed,
              formatter: () => piedata.COMPLETED,
              color: theme.palette.text.primary
            }
          }
        }
      }
    },
  }

  return (
    <Card>
      <CardContent>
        <ReactApexcharts type='donut' height={400} options={options} series={[piedata.COMPLETED, piedata.CREATED, piedata.EXPIRED, piedata.PENDING]} />
      </CardContent>
    </Card>
  )
}

export default ApexDonutChart
