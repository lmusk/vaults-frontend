// ** Type import
import { HorizontalNavItemsType } from 'src/@core/layouts/types'

const navigation = (): HorizontalNavItemsType => [
  {
    title: 'Home',
    path: '/home',
    icon: 'tabler:smart-home',
    _id:"test",
  },
  {
    title: 'Second Page',
    path: '/second-page',
    icon: 'tabler:mail',
    _id:"test",
  },
  {
    path: '/acl',
    action: 'read',
    subject: 'acl-page',
    title: 'Access Control',
    icon: 'tabler:shield',
    _id:"test",
  }
]

export default navigation
