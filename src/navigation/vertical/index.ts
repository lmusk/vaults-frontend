// ** Type import
import { VerticalNavItemsType } from 'src/@core/layouts/types'
const navigation = (): VerticalNavItemsType => {
  return [
    {
      title: 'Home',
      path: '/home',
      icon: 'tabler:smart-home',
      _id:"test"
    },
    {
      title: 'Permissions',
      path: '/permission',
      icon: 'tabler:mail',
      _id:"test"
    },
    {
      title: 'SideBar Manage',
      path: '/sidebar_manage',
      icon: 'tabler:shield',
      _id:"test"
    },
    {
      title: 'User Manage',
      path: '/user_manage',
      icon: 'tabler:user',
      _id:"test"
    }
    ,
    {
      title: 'Node Manage',
      path: '/node_manage',
      icon: 'tabler:smart-home',
      _id:"test"
    }
  ]
}

export default navigation
