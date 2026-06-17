import { Button, IconButton, Stack, Tab, Tabs, Tooltip, Typography } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { Box } from '@mui/system'
import { useState } from 'react'

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const CustomTabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const a11yProps = (index: number) => {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const TabDetail = (item: any) => {
  const { currency, balance } = item.item

  const [value, setValue] = useState<number>(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  }
  return (
    <>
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
          <Typography fontSize={18}>
            {balance} {currency}
          </Typography>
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
        </Stack>
      </Stack>

      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label='basic tabs example'>
            <Tab label='Transactions' {...a11yProps(0)} />
            <Tab label='Pending Requests' {...a11yProps(1)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          No Transactions
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          No Pending Requests
        </CustomTabPanel>
      </Box>
    </>
  )
}

export default TabDetail
