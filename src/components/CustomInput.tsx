import { Stack, IconButton, styled, InputBase, useMediaQuery } from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'
import SearchIcon from '@mui/icons-material/Search'

const CustomInput = ({ placeholder, ...props } : any) => {
  const theme = useTheme()
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'))

  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(3, 5),
      transition: theme.transitions.create('width'),
      width: '100%',
    }
  }))

  return (
    <>
      <Stack
        sx={{
          mt: isMobile ? 2: 4,
          borderRadius: '30px',
          border: `1px solid ${theme.palette.grey.A700}`,
          backgroundColor: theme.palette.customColors.bodyBg,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
        direction='row'
      >
        <StyledInputBase {...props} fullWidth placeholder={placeholder}></StyledInputBase>
      </Stack>
    </>
  )
}

export default CustomInput