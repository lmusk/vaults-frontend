// ** MUI Imports
import {
  CardContent,
  Box,
  Card,
  CardHeader,
  Typography,
  Stack,
  Tooltip,
  IconButton,
  MenuItem,
  Button,
  Menu
} from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'

// ** Custom Components Import
import Icon from 'src/@core/components/icon'
import { Avatar, Grid } from '@mui/material'
import { useDispatch } from 'src/store'

import { useRouter } from 'next/router'
import { useState } from 'react'
import ShowAccountDetail from 'src/views/pages/accounts/ShowDetailTabs'

// interface Props {
//   vaccounts: any
//   setCurrentVAccount: (value: string) => void
// }
const CurrencySymbols = {
  USD: '$',
  EUR: '€',
  IDR: 'Rp'
}

const WalletTabs = () => {
  const vaccounts:any []= [
    {
      ticker: 'BTC',
      balance: 0,
      inflation: 1.5,
    },
    {
      ticker: 'ETH',
      balance: 0,
      inflation: 5.5,
    },
    {
      ticker: 'USDC',
      balance: 0,
      inflation: 0.1,
    },
    {
      ticker: 'TRX',
      balance: 0,
      inflation: -4.23,
    },
    {
      name: 'USDT-TRX20',
      ticker: 'TRC20',
      balance: 0,
      inflation: -0.01,
    },
    {
      name: 'USDT-ERC20',
      ticker: 'ERC20',
      balance: 0,
      inflation: 0.01,
    }
  ]

  const fiatAccounts:any []= [
    {
      name: 'USD',
      price: 0,
    },
    {
      name: 'EUR',
      price: 0,
    },
    {
      name: 'IDR',
      price: 0,
    },
  ]


  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const open = Boolean(anchorEl)
  const [currentItem, setCurrentItem] = useState<any>(null)
  const [openModal, setOpenModal] = useState<Boolean>(false)
  const handleDialogToggle = () => setOpenModal(!openModal)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>, item: any) => {
    setCurrentItem(item)
    setAnchorEl(event.currentTarget)
  }
  const handleClose = (type: number) => {
    if (type === 1) {
      handleDialogToggle()
    } else {
    }
    setAnchorEl(null)
  }

  const renderCryptoTabs = (theme: Theme) => {
    return vaccounts.map((item: any, index: any) => {
      return (
        <Grid item xs={11.6} lg={1.9} sm={5.6} key={index}>
          <Stack
            sx={{
              borderWidth: 1,
              alignItems: 'left',
              borderRadius: '10px',
              rowGap: 1,
              borderStyle: 'dashed',
              borderColor: theme.palette.primary.main,
              padding: [1, 2],
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <Stack direction='row' justifyContent='space-between'>
              <Stack direction='row' spacing={3} sx={{ alignItems: 'center' }}>
                <Avatar alt={item.currency} src={`/images/cryptocurrencies/${item.ticker}.png`} sx={{ width: 40, height: 40 }} />
                <Stack direction='row' alignItems='center' columnGap={1}>
                  <Typography fontWeight={'bold'} >{item?.name ?? item.ticker}</Typography>
                </Stack>
              </Stack>
            </Stack>

            <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
              <Stack >
                <Typography fontSize={16} sx={{ fontWeight: 500, color: 'text.secondary', textTransform: 'capitalize' }}>
                  $ {item.balance}
                </Typography>
              </Stack>

              <Stack direction={'row'}>
                <Tooltip title='Deposit' placement='top'>
                  <IconButton>
                    <Icon color={theme.palette.primary.main} icon='tabler:circle-arrow-down-left' />
                  </IconButton>
                </Tooltip>
                <Tooltip title='Withdraw' placement='top'>
                  <IconButton>
                    <Icon color='orange' icon='tabler:circle-arrow-up-right-filled' onClick={() => navigator.clipboard.writeText(item.wallet_id)} />
                  </IconButton>
                </Tooltip>
              </Stack>

            </Stack>
          </Stack>
        </Grid>
      )
    })
  }
  // ** Hook

  const renderFiatTabs = (theme: Theme) => {
    return fiatAccounts.map((item: any, index: any) => {
      return (
        <Grid item xs={11.6} lg={1.9} sm={3} key={index}>
          <Stack
            sx={{
              borderWidth: 1,
              alignItems: 'left',
              borderRadius: '10px',
              rowGap: 3,
              borderStyle: 'dashed',
              borderColor: theme.palette.primary.main,
              padding: 3,
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <Stack direction='row' justifyContent='space-between' alignItems='center'>
              <Stack direction='row' spacing={3} sx={{ alignItems: 'center' }}>
                <Avatar alt={item.currency} src={`/images/flags/${item.name}.svg`} sx={{ width: 40, height: 40 }} />
                <Stack direction='row' alignItems='center' columnGap={1}>
                  <Typography fontWeight={'bold'} >{item?.name ?? 'No Custom Name'}</Typography>
                </Stack>
              </Stack>
              <Stack >
                <Typography fontSize={16} sx={{ fontWeight: 500, color: 'text.secondary', textTransform: 'capitalize' }}>
                  {CurrencySymbols[item.name as keyof typeof CurrencySymbols]} {item.price}
                </Typography>
              </Stack>
            </Stack>

          </Stack>
        </Grid>
      )
    })
  }
  const theme = useTheme()

  return (
    <>
      <Card>
        <CardHeader titleTypographyProps={{color:theme.palette.primary.main}} title='Wallets' subheader='Crypto accounts' />
        <CardContent>
          <Grid sx={{display: 'flex', justifyContent: ''}} container spacing={5}>
            {renderCryptoTabs(theme)}
          </Grid>
        </CardContent>
        <CardHeader title='Treasury' subheader='Fiat accounts' />
        <CardContent>
          <Grid sx={{display: 'flex', justifyContent: ''}} container spacing={5}>
            {renderFiatTabs(theme)}
          </Grid>
        </CardContent>
        <ShowAccountDetail item={currentItem} handleDialogToggle={handleDialogToggle} open={openModal} />
      </Card>
    </>
  )
}

export default WalletTabs
