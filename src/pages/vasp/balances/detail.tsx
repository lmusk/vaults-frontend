import { Button, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { TabDataProp } from './index'

const TabDetail = (item: any) => {
  const {currency, balance} = item.item
  return (
    <Stack direction='row' sx={{ justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }}>
      <Stack>
        <Typography fontSize={14} sx={{ display: 'flex', alignItems: 'center' }}>
          <span>Available to trade</span>
          <Tooltip title='available to testtesttest' placement='top'>
            <IconButton>
              <Icon icon='tabler:info-circle' fontSize={14} />
            </IconButton>
          </Tooltip>
        </Typography>
        <Typography fontSize={18}>{balance} {currency}</Typography>
      </Stack>
      <Stack direction='row' columnGap={3} justifyContent='end'>
        <Button variant='contained'>
          Deposit
          <Icon icon='tabler:arrow-down-left' fontSize='1.125rem' />
        </Button>
        <Button variant='outlined'>
          Withdraw
          <Icon icon='tabler:arrow-up-right' fontSize='1.125rem' />
        </Button>
        <Button variant='outlined'>
          Swap
          <Icon icon='tabler:arrows-up-down' fontSize='1.125rem' />
        </Button>
      </Stack>
    </Stack>
  )
}

export default TabDetail
