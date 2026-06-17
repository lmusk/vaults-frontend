// ** MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'

// ** Third Party Imports
import { Line } from 'react-chartjs-2'
import { ChartData, ChartOptions } from 'chart.js'

interface LineProps {
  white: string
  yellow: string
  blue: string
  warning: string
  warning1: string
  primary: string
  success: string
  labelColor: string
  borderColor: string
  legendColor: string
  accountNumbers: string[]
  vaccountBalanceQuarterly: any
}

const ChartjsLineChart = (props: LineProps) => {
  // ** Props
  const { white, yellow, blue, primary, success, warning, warning1, labelColor, borderColor, legendColor, accountNumbers, vaccountBalanceQuarterly } = props
  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        ticks: { color: labelColor },
        grid: {
          color: borderColor
        }
      },
      y: {
        // min: 0,
        // max: 400,
        ticks: {
          stepSize: 1000,
          color: labelColor
        },
        grid: {
          color: borderColor
        }
      }
    },
    plugins: {
      legend: {
        align: 'end',
        position: 'top',
        labels: {
          padding: 25,
          boxWidth: 10,
          color: legendColor,
          usePointStyle: true
        }
      }
    }
  }

  const data: ChartData<'line'> = {
    labels: accountNumbers,
    datasets: [
      {
        fill: false,
        tension: 0.5,
        pointRadius: 1,
        label: 'Q1(2024)',
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: primary,
        backgroundColor: primary,
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: primary,
        data: vaccountBalanceQuarterly.q12024
      },
      {
        fill: false,
        tension: 0.5,
        pointRadius: 1,
        label: 'Q2(2024)',
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: success,
        backgroundColor: success,
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: success,
        data: vaccountBalanceQuarterly.q22024
      },
      {
        fill: false,
        tension: 0.5,
        pointRadius: 1,
        label: 'Q3(2024)',
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: blue,
        backgroundColor: blue,
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: blue,
        data: vaccountBalanceQuarterly.q32024
      },
      {
        fill: false,
        tension: 0.5,
        pointRadius: 1,
        label: 'Q4(2024)',
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: '#e91e63',
        backgroundColor: '#e91e63',
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: '#e91e63',
        data: vaccountBalanceQuarterly.q42024
      },
      {
        fill: false,
        tension: 0.5,
        pointRadius: 1,
        label: 'Q1(2025)',
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: '#9c27b0',
        backgroundColor: '#9c27b0',
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: '#9c27b0',
        data: vaccountBalanceQuarterly.q12025
      },
      {
        fill: false,
        tension: 0.5,
        pointRadius: 1,
        label: 'Q2(2025)',
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: '#4CAF50',
        backgroundColor: '#4CAF50',
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: '#4CAF50',
        data: vaccountBalanceQuarterly.q22025
      },
      {
        fill: false,
        tension: 0.5,
        label: 'Q3(2025)',
        pointRadius: 1,
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: warning,
        backgroundColor: warning,
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: warning,
        data: vaccountBalanceQuarterly.q32025
      },
      {
        fill: false,
        tension: 0.5,
        pointRadius: 1,
        label: 'Q4(2025)',
        pointHoverRadius: 5,
        pointStyle: 'circle',
        borderColor: '#3f51b5',
        backgroundColor: '#3f51b5',
        pointHoverBorderWidth: 5,
        pointHoverBorderColor: white,
        pointBorderColor: 'transparent',
        pointHoverBackgroundColor: '#3f51b5',
        data: vaccountBalanceQuarterly.q42025
      }
    ]
  }

  return (
    <Card>
      <CardHeader title='VA Account Balance By Quarter and Yearly' />
      <CardContent>
        <Line data={data} height={400} options={options} />
      </CardContent>
    </Card>
  )
}

export default ChartjsLineChart
