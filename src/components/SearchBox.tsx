import { Stack, IconButton, styled, InputBase } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import SearchIcon from '@mui/icons-material/Search'

const SearchBox = () => {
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
      <Stack
        sx={{
          mt: 5,
          borderRadius: '30px',
          border: `1px solid ${theme.palette.primary.main}`,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: theme.spacing(1, 2, 1, 3)
        }}
        direction='row'
      >
        <StyledInputBase fullWidth placeholder='search'></StyledInputBase>
        <Stack
          sx={{
            padding: theme.spacing(2),
            backgroundColor: `${theme.palette.primary.main}`,
            borderRadius: '50%'
          }}
        >
          <SearchIcon />
        </Stack>
      </Stack>
    </>
  )
}

export default SearchBox