// ** MUI Imports
import { CardContent, Card, Stack, Grid, Typography, TextField } from '@mui/material'
import { Theme, useTheme, styled, alpha } from '@mui/material/styles'
import { InputBase } from '@mui/material'
// ** Custom Components Import
import Icon from 'src/@core/components/icon'
import SearchIcon from '@mui/icons-material/Search'

import { useRouter } from 'next/router'
import { useState } from 'react'
import SearchBox from 'src/components/SearchBox'

const GoogleMap = () => {
  const router = useRouter()

  const [openModal, setOpenModal] = useState<Boolean>(false)
  const handleDialogToggle = () => setOpenModal(!openModal)

  // const handleClick = (event: React.MouseEvent<HTMLButtonElement>, item: any) => {
  //   setCurrentItem(item)
  //   setAnchorEl(event.currentTarget)
  // }

  const theme = useTheme()
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(3, 1, 3, 0),
      // vertical padding + font size from searchIcon
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('md')]: {
        width: '20ch'
      }
    }
  }))
  return (
    <>
      <Card>
        <CardContent>
          <Grid container md={12} spacing={5}>
            <Grid item md={6} padding={5}>
              <Stack sx={{ padding: 10 }} gap={5}>
                <Typography sx={{ fontSize: 60, fontWeight: 'bold' }}>How Can We Help You?</Typography>
                <Typography sx={{ fontSize: 20, padding: 3 }}>
                  Welcome to our Help Center! We're here to provide you with the assistance and information you need.
                </Typography>
                <SearchBox />
              </Stack>
            </Grid>
            <Grid item md={6} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <img src='/images/main-logo.png' width='300'></img>

            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default GoogleMap
