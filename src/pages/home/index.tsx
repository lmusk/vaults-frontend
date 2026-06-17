// ** MUI Import
import Grid from '@mui/material/Grid'
import { useCallback, useContext, useEffect, useState } from 'react'

// ** Demo Component Imports
import AccountTab from 'src/views/pages/accounts/AccountTabs'
import Revenu from 'src/views/pages/accounts/Revenu'
import TransactionTab from 'src/views/pages/accounts/TransactionTabs'
import { getTransactions, getHomeData } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'
import WalletTabs from 'src/views/pages/accounts/WalletTabs'
import VaAccountTab from 'src/views/pages/accounts/vaproviderstab'
import FiatTabs from 'src/views/pages/accounts/FiatTabs'
import { useAuth } from 'src/hooks/useAuth'
import { isSuperAdmin } from 'src/configs'

export interface revenuProps {
  Total_ledger_balance: number
}

const Home = () => {

  const { user } = useAuth()
  const { setLoading } = useContext(LoadingContext)
  const [vaccounts, setVAccounts] = useState<any>([])
  const [transactions, setTransactions] = useState<any>([])
  const [psplist, setPsplist] = useState<any>([])
  const [vapdList, setVapdList] = useState<any>([])
  const [currentVAccount, setCurrentVAccount] = useState<string>('')
  const [dateType, setDateType] = useState<string>('')
  const [currency, setCurrency] = useState<string>('')
  const [status, setStatus] = useState<string>('')
  const [PSPType, setPSPType] = useState<string>('')
  const [integrationType, setIntegrationType] = useState<string>('LIVE')
  const [revenuData, setRevenuData] = useState<revenuProps>({
    Total_ledger_balance: 0
  })

  const init = useCallback(async () => {
    const rdata = await getHomeData()
    if (rdata.status) {
      setRevenuData(rdata.data)
      setVAccounts(rdata.data.accounts)
      setPsplist(rdata.data.psplist)
      setVapdList(rdata.data.vabankpd)

      if (rdata.data.psplist.length) {
        setPSPType(rdata.data.psplist[0].name)
      }
    }
  }, [])

  useEffect(() => {
    init()
  }, [init])

  // const getTrx = useCallback(async () => {
  //   if (PSPType && PSPType.length) {
  //     const params = {
  //       PSPType: PSPType,
  //       dateType: dateType,
  //       currency: currency,
  //       status: status,
  //       integrationType: integrationType
  //     }
  //     setLoading(true)
  //     const rdata = await getTransactions(params)
  //     setLoading(false)
  //     if (rdata.status) {
  //       setTransactions(rdata.data)
  //     }
  //   }
  // }, [PSPType, dateType, status, currency, integrationType])

  // useEffect(() => {
  //   getTrx()
  // }, [getTrx])

  return (
    <Grid container>
      <Grid item xs={12} lg={12} sm={12} display='grid'>
        <WalletTabs />
        {
          isSuperAdmin(user?.permissionId._id) ?
            <VaAccountTab vaccounts={vapdList} /> : null
        }
        <AccountTab vaccounts={vaccounts} setCurrentVAccount={setCurrentVAccount} />
        <TransactionTab
          // transactions={transactions}
          // dateType={dateType}
          // setDateType={setDateType}
          // setCurrency={setCurrency}
          // setStatus={setStatus}
          // psplist={psplist}
          // setPSPType={setPSPType}
          // PSPType={PSPType}
          // integrationType={integrationType}
          // setIntegrationType={setIntegrationType}
        />
      </Grid>
    </Grid>
  )
}

export default Home
