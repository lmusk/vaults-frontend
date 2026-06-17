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

const FiatTabs = () => {
  const vaccounts:any []= [
    {
      name: 'USD',
      price: 10000,
    },
    {
      name: 'EUR',
      price: 5000,
    },
    {
      name: 'IDR',
      price: 584.40,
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

  const renderTabs = (theme: Theme) => {
    return vaccounts.map((item: any, index: any) => {
      return (
        <Grid item xs={11.6} lg={2.1} sm={5.6} key={index}>
          <Stack
            sx={{
              borderWidth: 1,
              alignItems: 'left',
              borderRadius: '10px',
              rowGap: 8,
              borderStyle: 'dashed',
              borderColor: theme.palette.primary.main,
              padding: 3,
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <Stack direction='row' justifyContent='space-between'>
              <Stack direction='row' spacing={3} sx={{ alignItems: 'center' }}>
                <Avatar alt={item.currency} src={`/images/flags/${item.name}.svg`} sx={{ width: 40, height: 40 }} />
                <Stack direction='row' alignItems='center' columnGap={1}>
                  <Typography fontSize={16}>{item.name ? item.name : 'No Custom Name'}</Typography>
                </Stack>
              </Stack>
              {item?.priority && (
                <Stack
                  direction='row'
                  alignItems={'center'}
                  padding={'0.3rem'}
                  justifyContent='space-between'
                  sx={{ background: '#8af78a24', borderRadius: '10px', height: '30px' }}
                >
                  <Avatar alt={item.priority} src='/images/star.png' sx={{ width: 20, height: 20 }} />
                  <Typography fontSize={11} sx={{ color: 'green', marginLeft: '0.3rem' }}>
                    Primary
                  </Typography>
                </Stack>
              )}
            </Stack>

            <Stack direction={'row'} justifyContent={'space-between'} alignItems={'end'} spacing={2}>
              <Stack >
                <Typography fontSize={16} sx={{ fontWeight: 500, color: 'text.secondary', textTransform: 'capitalize' }}>
                  {CurrencySymbols[item.name as keyof typeof CurrencySymbols]} {item.price}
                </Typography>
              </Stack>
{/*               
              <Stack direction={'row'} spacing={2}>
                <Typography sx={{ fontWeight: 500, color: `${item.inflation >= 0 ? 'green' : 'red'}`, textTransform: 'capitalize' }}>
                  {item.inflation} %
                </Typography>
              </Stack> */}

            </Stack>
          </Stack>
        </Grid>
      )
    })
  }
  // ** Hook
  const theme = useTheme()

  return (
    <>
      <Card>
        <CardHeader title='Treasury' subheader='Fiat accounts' />
        <CardContent>
          <Grid sx={{display: 'flex', justifyContent: ''}} container spacing={5}>
            {renderTabs(theme)}
          </Grid>
        </CardContent>
        <ShowAccountDetail item={currentItem} handleDialogToggle={handleDialogToggle} open={openModal} />
      </Card>
    </>
  )
}

export default FiatTabs
