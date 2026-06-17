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

interface Props {
  vaccounts: any
  setCurrentVAccount: (value: string) => void
}
const AccountTab = ({ vaccounts, setCurrentVAccount }: Props) => {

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
        <Grid item xs={11} lg={3} sm={5} key={index} >
          <Stack
            sx={{
              borderWidth: 1,
              alignItems: 'left',
              borderRadius: '10px',
              rowGap: 2.5,
              borderStyle: 'dashed',
              borderColor: theme.palette.primary.main,
              padding: 3,
              height: '80%',
              justifyContent: 'space-between',
              overflow: "hidden",
              pb: 5
            }}
            onClick={() => setCurrentVAccount(item.id)}
          >
            <Stack direction='row' justifyContent='space-between'>
              <Stack direction='row' spacing={3} sx={{ alignItems: 'flex-start' }}>
                <Avatar alt={item.currency} src={`/images/flags/${item.currency}.svg`} sx={{ width: 30, height: 30 }} />
                <Stack>
                  <Typography fontSize={13}>{item.name ? item.name : 'No Custom Name'}</Typography>
                  {/* <Typography fontSize={11}>{item.bank}</Typography> */}
                  <Typography fontSize={11}>
                    {item.accountNumber} | {item.currency} {item.swift ? `| ${item.swift}` : ''}
                  </Typography>
                </Stack>
              </Stack>
              {item?.priority && (
                <Stack direction="row" alignItems={"center"} padding={"0.3rem"} justifyContent="space-between" sx={{ background: "#8af78a24", borderRadius: '10px', height: "30px" }}>
                  <Avatar alt={item.priority} src='/images/star.png' sx={{ width: 20, height: 20 }} />
                  <Typography fontSize={11} sx={{ color: 'green', marginLeft: "0.3rem" }}>Primary</Typography>
                </Stack>
              )}
            </Stack>

            <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'} spacing={2}>
              <Stack direction={'row'} spacing={2}>
                <Icon icon={`fa:${item?.currency ? item.currency.toLowerCase() : ''}`} />
                <Typography sx={{ fontWeight: 500, color: 'text.secondary', textTransform: 'capitalize' }}>
                  {item.balance ? item.balance.toFixed(0):0}
                </Typography>
              </Stack>

              <Stack direction={'row'}>
                <IconButton
                  id='basic-button'
                  aria-controls={open ? 'basic-menu' : undefined}
                  aria-haspopup='true'
                  aria-expanded={open ? 'true' : undefined}
                  onClick={e => handleClick(e, item)}
                >
                  <Icon icon='tabler:dots-vertical' />
                </IconButton>
                <Menu
                  id='basic-menu'
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  MenuListProps={{
                    'aria-labelledby': 'basic-button'
                  }}
                >
                  <MenuItem onClick={() => handleClose(1)}>
                    <Icon icon='tabler:file' />
                    View Account Detail
                  </MenuItem>
                  <MenuItem onClick={() => handleClose(2)}>
                    <Icon icon='tabler:rotate-clockwise-2' />
                    View Transactions
                  </MenuItem>
                </Menu>
                <Tooltip title='Make A Transfer' placement='top'>
                  <IconButton>
                    <Icon icon='tabler:transfer' />
                  </IconButton>
                </Tooltip>
                <Tooltip title='Make A Payment' placement='top'>
                  <IconButton>
                    <Icon icon='tabler:credit-card-pay' onClick={() => navigator.clipboard.writeText(item.wallet_id)} />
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
  const theme = useTheme()

  return (
    <>
      <Card sx={{ mt: 5 }}>
        <CardHeader title='Accounts' subheader='All accounts' />
        <CardContent>
          <Grid display={"flex"} justifyContent={"flex-start"} container spacing={5}>
            {renderTabs(theme)}
          </Grid>
        </CardContent>
        <ShowAccountDetail item={currentItem} handleDialogToggle={handleDialogToggle} open={openModal} />
      </Card>
    </>
  )
}

export default AccountTab
