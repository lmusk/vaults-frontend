// ** React Imports
import { useCallback, useState, useEffect, forwardRef } from 'react'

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
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  MenuItem
} from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'

// ** Custom Components Import
import Icon from 'src/@core/components/icon'
import { Avatar, Grid } from '@mui/material'

import CustomChip from 'src/@core/components/mui/chip'
import { ThemeColor } from 'src/@core/layouts/types'

// ** Third Party Imports
import format from 'date-fns/format'
import addDays from 'date-fns/addDays'
import DatePicker, { ReactDatePickerProps } from 'react-datepicker'

// ** Types
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import CustomTextField from 'src/@core/components/mui/text-field'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { trxStatusOptions, integrationTypes, isSuperAdmin } from 'src/configs'
import { get_currencyList } from 'src/_api'
import { useAuth } from 'src/hooks/useAuth'
import { StringMap } from 'i18next'

interface StatusType {
  [key: string]: ThemeColor
}

const StausObj: StatusType = {
  PROCESSING: 'warning',
  FAILED: 'error',
  REJECTED: 'error',
  SUCCESS: 'success',
  ACCEPTED: 'success',
  BUY: 'success',
  SELL: 'error'
}

interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}

interface UserStatusType {
  [key: string]: ThemeColor
}

const userStausObj: UserStatusType = {
  completed: 'success',
  pending: 'info',
  rejected: 'error'
}

type transactionProp = {
  asset: string
  amount: number
  date: string
  orderType: string
  pricePerToken?: number
  status: string
}

const transactions: transactionProp[] = [
  {
    asset: 'USDT',
    amount: 4932.3223,
    date: '25 NOV 2024, 01:58',
    orderType: 'BUY',
    pricePerToken: 1.0056028,
    status: 'completed'
  },
  {
    asset: 'USDT',
    amount: 50000,
    date: '25 NOV 2024, 01:10',
    orderType: 'BUY',
    pricePerToken: 1.0056028,
    status: 'completed'
  },
  {
    asset: 'USDT',
    amount: 7500,
    date: '14 NOV 2024, 14:27',
    orderType: 'SELL',
    pricePerToken: 1,
    status: 'completed'
  },
  {
    asset: 'USDT',
    amount: 4932942,
    date: '25 NOV 2024, 01:58',
    orderType: 'BUY',
    pricePerToken: 1.001149,
    status: 'completed'
  },
  {
    asset: 'USDT',
    amount: 49942.569,
    date: '25 NOV 2024, 01:58',
    orderType: 'BUY',
    status: 'rejected'
  },
  {
    asset: 'USDT',
    amount: 49942.569,
    date: '25 NOV 2024, 01:58',
    orderType: 'BUY',
    status: 'rejected'
  },
  {
    asset: 'USDT',
    amount: 49942.569,
    date: '25 NOV 2024, 01:58',
    orderType: 'BUY',
    status: 'rejected'
  }
]

const VaspTransactions = () => {
  return (
    <>
      <Card sx={{ mt: 5 }}>
        <CardHeader title='Orders Places' />

        <CardContent>
          <Grid container spacing={5}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label='simple table'>
                <TableHead>
                  <TableRow sx={{ '&:last-child td, &:last-child th': { fontSize: 10 } }}>
                    <TableCell>Asset</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Order Type</TableCell>
                    <TableCell>Price per token</TableCell>
                    <TableCell>Total Amount</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions?.map((item: transactionProp, index: number) => (
                    <TableRow key={index} sx={{ '& td': { fontSize: 11 } }}>
                      <TableCell sx={{ display:'flex', alignItems: 'center', columnGap: 3}}>
                        <Avatar
                          src={`/images/cryptocurrencies/${item.asset}.png`}
                          sx={{ width: '30px', height: '30px' }}
                        ></Avatar>
                        {item.asset}
                      </TableCell>
                      <TableCell>{item.amount}</TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>
                        <CustomChip
                          rounded
                          skin='light'
                          size='small'
                          label={item.orderType}
                          color={StausObj[item.orderType]}
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </TableCell>
                      <TableCell>{item.pricePerToken ?? '-'}</TableCell>
                      <TableCell>{item.pricePerToken? item.amount * item.pricePerToken : '-'}</TableCell>
                      <TableCell>
                        <CustomChip
                          rounded
                          skin='light'
                          size='small'
                          label={item.status}
                          color={userStausObj[item.status]}
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default VaspTransactions
