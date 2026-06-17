// ** Next Import
import Link from 'next/link'

// ** MUI Imports
import IconButton from '@mui/material/IconButton'
import Box, { BoxProps } from '@mui/material/Box'
import { styled, useTheme } from '@mui/material/styles'
import Typography, { TypographyProps } from '@mui/material/Typography'

// ** Type Import
import { LayoutProps } from 'src/@core/layouts/types'

// ** Custom Icon Import
import Icon from 'src/@core/components/icon'

// ** Configs
import themeConfig from 'src/configs/themeConfig'
import { useAuth } from 'src/hooks/useAuth'
import { useRouter } from 'next/router'
import { apidomain } from 'src/configs'
import { useEffect, useState } from 'react'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { List, ListItem, ListItemText } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'

interface Props {
  navHover: boolean
  collapsedNavWidth: number
  hidden: LayoutProps['hidden']
  navigationBorderWidth: number
  toggleNavVisibility: () => void
  settings: LayoutProps['settings']
  saveSettings: LayoutProps['saveSettings']
  navMenuBranding?: LayoutProps['verticalLayoutProps']['navMenu']['branding']
  menuLockedIcon?: LayoutProps['verticalLayoutProps']['navMenu']['lockedIcon']
  menuUnlockedIcon?: LayoutProps['verticalLayoutProps']['navMenu']['unlockedIcon']
  verticalNavItems?: any
}

const HeaderTitle = styled(Typography)<TypographyProps>({
  fontWeight: 700,
  lineHeight: '24px',
  transition: 'opacity .25s ease-in-out, margin .25s ease-in-out'
})

const LinkStyled = styled(Link)({
  display: 'flex',
  alignItems: 'center',
  textDecoration: 'none'
})

const VerticalNavHeader = (props: Props) => {
  // ** Props
  const {
    hidden,
    navHover,
    settings,
    saveSettings,
    collapsedNavWidth,
    toggleNavVisibility,
    navigationBorderWidth,
    menuLockedIcon: userMenuLockedIcon,
    navMenuBranding: userNavMenuBranding,
    menuUnlockedIcon: userMenuUnlockedIcon,
    verticalNavItems
  } = props

  // ** Hooks & Vars
  const theme = useTheme()
  const router = useRouter()
  const { navCollapsed } = settings

  const menuCollapsedStyles = navCollapsed && !navHover ? { opacity: 0 } : { opacity: 1 }

  const [siderbarItems, setSiderbarItems] = useState<any>([])
  const [navLink, setNavLink] = useState<any>(null)

  const menuHeaderPaddingLeft = () => {
    if (navCollapsed && !navHover) {
      if (userNavMenuBranding) {
        return 0
      } else {
        return (collapsedNavWidth - navigationBorderWidth - 34) / 8
      }
    } else {
      return 6
    }
  }

  const MenuLockedIcon = () => userMenuLockedIcon || <Icon icon='tabler:circle-dot' />

  const MenuUnlockedIcon = () => userMenuUnlockedIcon || <Icon icon='tabler:circle' />

  // ** Styled Components
  const MenuHeaderWrapper = styled(Box)<BoxProps>(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: navCollapsed && !navHover ? 0 : theme.spacing(3.5),
    transition: 'padding .25s ease-in-out',
    minHeight: theme.mixins.toolbar.minHeight
  }))

  function collectEmptyChildrenNodes(node: any, result: any) {
    if (Array.isArray(node.children) && node.children.length === 0) {
      result.push(node);
    }
    if (node.children && node.children.length > 0) {
      for (let child of node.children) {
        collectEmptyChildrenNodes(child, result);
      }
    }
  }

  function getFilteredData(dataArray: any) {
    let filteredData: any = [];
    for (let item of dataArray) {
      collectEmptyChildrenNodes(item, filteredData);
    }
    return filteredData;
  }

  useEffect(() => {
    const filteredData = getFilteredData(verticalNavItems);
    setSiderbarItems(filteredData);
  }, [verticalNavItems])

  useEffect(() => {
    const handleNavigation = async () => {
      if (!navLink) return;
      try {
        await router.replace(navLink?.path);
        setNavLink(null);
      } catch (error) {
        console.error("Navigation failed:", error);
      }
    };
    handleNavigation();
  }, [navLink])

  const { logo } = useAuth()
  return (
    <>
      <MenuHeaderWrapper className='nav-header' sx={{ pl: menuHeaderPaddingLeft() }}>
        {userNavMenuBranding ? (
          userNavMenuBranding(props)
        ) : (
          <LinkStyled href='/'>
            {navCollapsed && !navHover ? (
              <img src='/images/main-logo.png' width={'100%'} height={40} alt='logo' />
            ) : (
              <img src={`${apidomain}/${logo}`} width={'131px'} height={50} alt='logo' />
            )}
          </LinkStyled>
        )}

        {hidden ? (
          <IconButton
            disableRipple
            disableFocusRipple
            onClick={toggleNavVisibility}
            sx={{ p: 0, color: 'text.secondary', backgroundColor: 'transparent !important' }}
          >
            <Icon icon='tabler:x' fontSize='1.25rem' />
          </IconButton>
        ) : userMenuLockedIcon === null && userMenuUnlockedIcon === null ? null : (
          <IconButton
            disableRipple
            disableFocusRipple
            onClick={() => saveSettings({ ...settings, navCollapsed: !navCollapsed })}
            sx={{
              p: 0,
              color: 'text.primary',
              backgroundColor: 'transparent !important',
              '& svg': {
                fontSize: '1.25rem',
                ...menuCollapsedStyles,
                transition: 'opacity .25s ease-in-out'
              }
            }}
          >
            {navCollapsed ? MenuUnlockedIcon() : MenuLockedIcon()}
          </IconButton>
        )}
      </MenuHeaderWrapper>
      <CustomAutocomplete
        autoHighlight
        sx={{ mx: 4, my: 2 }}
        options={siderbarItems}
        value={navLink}
        isOptionEqualToValue={(option, value) => option._id === value._id}
        onChange={(e, data) => {
          setNavLink(data)
        }}
        ListboxComponent={List}
        getOptionLabel={(option: any) => `${option.title}` || ''}
        renderInput={params => (
          <CustomTextField
            // sx={{ height: '100px' }}
            {...params}
            // label='From'
            placeholder='Search Item'
          />
        )}
        renderOption={(props, option) => (
          <ListItem {...props} value={option.path} key={option._id}>
            <ListItemText primary={`${option.title}`} />
          </ListItem>
        )}
      />
    </>
  )
}

export default VerticalNavHeader
