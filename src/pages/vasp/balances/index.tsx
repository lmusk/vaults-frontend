import { Avatar, Box, Stack, Tab, Tabs, Typography, useTheme } from '@mui/material'
import { useState } from 'react'
import TabDetail from './detail'
import TabTransaction from './transaction'

const a11yProps = (index: number) => {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  }
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

export type TabDataProp = {
  currency: string
  balance: number
}

const CustomTabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props

  return (
    <Box
      sx={{ width: '100%' }}
      role='tabpanel'
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </Box>
  )
}

const TabData: TabDataProp[] = [
  {
    currency: 'AED',
    balance: 0
  },
  {
    currency: 'USD',
    balance: 10
  },
  {
    currency: 'EUR',
    balance: 20
  }
]

const VaspBalances = () => {
  const theme = useTheme()
  const [value, setValue] = useState<number>(0)

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }

  return (
    <>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ bgcolor: 'background.paper', display: 'flex', padding: 5 }}>
          <Tabs
            orientation='vertical'
            variant='scrollable'
            value={value}
            onChange={handleChange}
            aria-label='Vertical tabs example'
          >
            {TabData.map((item: TabDataProp, index: number) => (
              <Tab
                aria-setsize={10}
                label={
                  <Stack direction='row' gap={3} alignItems='center' sx={{ width: 'max-content' }}>
                    <Avatar src={`/images/flags/${item.currency}.svg`} sx={{ width: '30px', height: '30px' }}></Avatar>
                    <Stack alignItems='start'>
                      <Typography>{item.currency}</Typography>
                      <Typography fontSize={12}>
                        Balance: {item.balance} {item.currency}
                      </Typography>
                    </Stack>
                  </Stack>
                }
                {...a11yProps(index)}
              />
            ))}
          </Tabs>
          {TabData.map((item: TabDataProp, index: number) => (
            <CustomTabPanel value={value} index={index}>
              <Stack rowGap={10}>
                <TabDetail item={item} />
                <TabTransaction />
              </Stack>
            </CustomTabPanel>
          ))}
        </Box>
      </Box>
    </>
  )
}

export default VaspBalances
