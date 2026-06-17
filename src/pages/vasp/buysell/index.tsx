// ** MUI Import
import Grid from '@mui/material/Grid'
import { useCallback, useContext, useEffect, useState } from 'react'
import { Button, CardHeader, Divider, MenuItem, Typography, useTheme } from '@mui/material'

// ** Demo Component Imports
import { getTransactions, getHomeData } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'
import { Stack } from '@mui/system'
import { Card } from '@mui/material'
import CardStatsWithLineChart from 'src/@core/components/card-statistics/card-stats-with-line-chart'
import CustomTextField from 'src/@core/components/mui/text-field'
import Icon from 'src/@core/components/icon'
import { useLoading } from 'src/hooks/useAuth'

export interface revenuProps {
  Total_ledger_balance: number
}
interface CurrencyData {
  TYPE: string;
  IMAGEURL: string;
  FROMSYMBOL: string;
  PRICE: number;
  TOSYMBOL: string;
  FLAGS: string;
  CHANGEPCT24HOUR: number;
}

interface CryptocurrencyData {
  USD: CurrencyData;
  // Add other currency codes if needed
}

interface Cryptocurrency {
  BTC: CryptocurrencyData;
  ETH: CryptocurrencyData;
  USDT: CryptocurrencyData;
  USDC: CryptocurrencyData;
}

const CryptoCurrency = ['USDT', 'USDC', 'ETH', 'BTC']
const initialData: Cryptocurrency = {
  "BTC": {
    "USD": {
      // Initial values for BTC USD data
      TYPE: "",
      IMAGEURL: "",
      FROMSYMBOL: "",
      PRICE: 60000,
      TOSYMBOL: "",
      FLAGS: "",
      CHANGEPCT24HOUR: 0.00,
      // Initialize other properties with appropriate types
    }
  },
  "ETH": {
    "USD": {
      // Initial values for ETH USD data
      TYPE: "",
      IMAGEURL: "",
      FROMSYMBOL: "",
      PRICE: 3000,
      TOSYMBOL: "",
      FLAGS: "",
      CHANGEPCT24HOUR: 0.00,
      // Initialize other properties with appropriate types
    }
  },
  "USDT": {
    "USD": {
      // Initial values for USDT USD data
      TYPE: "",
      IMAGEURL: "",
      FROMSYMBOL: "",
      PRICE: 1,
      TOSYMBOL: "",
      FLAGS: "",
      CHANGEPCT24HOUR: 0.00,
      // Initialize other properties with appropriate types
    }
  },
  "USDC": {
    "USD": {
      // Initial values for USDT USD data
      TYPE: "",
      IMAGEURL: "",
      FROMSYMBOL: "",
      PRICE: 1,
      TOSYMBOL: "",
      FLAGS: "",
      CHANGEPCT24HOUR: 0.00,
      // Initialize other properties with appropriate types
    }
  }
};
const Home = () => {
  const {setLoading} = useLoading()
  const [prices, setPrices] = useState<Cryptocurrency>(initialData);
  const [selectedPair, setSelectedPair] = useState<keyof Cryptocurrency>('BTC')
  const [chartData, setChartData] = useState<any>()
  const [chartDataTime, setChartDataTime] = useState<any>()

  const [title, setTitle] = useState<string>('')

  const toTs = Math.floor(Date.now() / 1000);

  const handleChangePair = async(value: string) => {
    setSelectedPair(value as keyof Cryptocurrency)
    getTitle(value as keyof Cryptocurrency)
    setLoading(true)
    const responsedata = await fetch(`https://min-api.cryptocompare.com/data/v2/histominute?fsym=${value}&tsym=USD&limit=144&toTs=${toTs}&aggregate=10`);
    if (!responsedata.ok) {
      throw new Error('Network response ETH chart was not ok');
    }
    setLoading(false)
    const currencyData = await responsedata.json();
    const realData = currencyData.Data.Data
    setChartData(realData.map((point: any) => point.close))
    setChartDataTime(realData.map((point: any) => new Date(point.time * 1000)))
  }

  const getTitle = (value: keyof Cryptocurrency) => {
    let title = ''
    if( prices?.[value]?.USD.CHANGEPCT24HOUR > 0) title += '+ '
    else title += '-'

    title += prices?.[value]?.USD.CHANGEPCT24HOUR?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    title += " %"
    setTitle(title)
  }

  const init = useCallback( async () => {
    setLoading(true)
    const response = await fetch('https://min-api.cryptocompare.com/data/pricemultifull?fsyms=BTC,ETH,USDT,USDC&tsyms=USD');
    // const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false');

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    let data = await response.json();
    setPrices(data.RAW);

    const responsedata = await fetch(`https://min-api.cryptocompare.com/data/v2/histominute?fsym=${selectedPair}&tsym=USD&limit=144&toTs=${toTs}&aggregate=10`);
    if (!responsedata.ok) {
      throw new Error('Network response ETH chart was not ok');
    }
    setLoading(false)
    const currencyData = await responsedata.json();
    const realData = currencyData.Data.Data
    setChartData(realData.map((point: any) => point.close))
    setChartDataTime(realData.map((point: any) => new Date(point.time * 1000)))
  }, [])

  useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={7} lg={7} sm={12} display='grid'>
          <Card>
            <Stack rowGap={3}>
              <Stack sx={{ margin: 5, marginLeft: 10 }}>
                <Stack direction='row' alignItems='center'>
                  <img src={"https://cryptocompare.com" + prices?.[selectedPair]?.USD?.IMAGEURL} width={40} alt='img' />
                  <CardHeader
                    title={
                      <CustomTextField
                        sx={{ mb: 4, border:'unset!important' }}
                        select
                        value={selectedPair}
                        label='Selected Pair'
                        fullWidth
                        onChange={e => handleChangePair(e.target.value)}
                      >
                        {CryptoCurrency.map((item: string, index: number) => (
                          <MenuItem key={index} value={item}>
                            {item}/USD
                          </MenuItem>
                        ))}
                      </CustomTextField>
                    }
                  />
                </Stack>
                <Stack direction='row' gap={3}>
                  <Button size='small' variant='contained'>
                    Buy
                  </Button>
                  <Button size='small' variant='outlined'>
                    Sell
                  </Button>
                </Stack>
                <Stack direction='row' gap={3} sx={{ marginTop: 5 }} alignItems='end'>
                  <CustomTextField
                    // fullWidth
                    name='quantity'
                    label='Quantity'
                    type='number'
                    placeholder='Enter Quantity'
                  />
                  <CustomTextField
                    // fullWidth
                    type='number'
                    name='amount'
                    label='Amount'
                    placeholder='Enter Amount'
                  />
                  <Button variant='contained' sx={{ height: '100%' }}>
                    Request Quote
                    <Icon icon='tabler:arrow-narrow-right-dashed' fontSize='1.125rem' />
                  </Button>
                </Stack>
                <Stack direction='row' gap={3} marginTop={5}>
                  <Typography fontStyle='italic'>Available to trade</Typography>
                  <Typography>0 USD</Typography>
                </Stack>
              </Stack>
              <Divider sx={{ my: '0 !important' }} />
              <Stack
                sx={{
                  borderWidth: 1,
                  alignItems: 'left',
                  borderRadius: '10px',
                  rowGap: 5,
                  padding: 3,
                  justifyContent: 'space-between',
                  margin: 5,
                  marginLeft: 10
                }}
              >
                <CardStatsWithLineChart
                  stats={`${selectedPair}/USD`}
                  chartColor='success'
                  avatarColor='success'
                  title={`${title}`}
                  avatarIcon='tabler:credit-card'
                  chartSeries={[{ data: chartData }]}
                  chartDataTime = {chartDataTime}
                />
              </Stack>
            </Stack>
          </Card>
        </Grid>
        <Grid item xs={5} lg={5} sm={12} display='grid'>
          <Card></Card>
        </Grid>
      </Grid>
    </>
  )
}

export default Home
