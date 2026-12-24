import { useLocation, useNavigate } from 'react-router-dom'
import { List } from '@/components/mui'
import { ListItem } from '@/components/mui'
import { ListItemButton } from '@/components/mui'
import { ListItemIcon } from '@/components/mui'
import { ListItemText } from '@/components/mui'
import { Stack } from '@/components/mui'
import { HomeRounded as HomeRoundedIcon } from '@/components/mui'
import { PrecisionManufacturingRounded as PrecisionManufacturingRoundedIcon } from '@/components/mui'
import { FlashOnRounded as FlashOnRoundedIcon } from '@/components/mui'
import { FactCheckRounded as FactCheckRoundedIcon } from '@/components/mui'
import { Inventory2Rounded as Inventory2RoundedIcon } from '@/components/mui'
import { LocalShippingRounded as LocalShippingRoundedIcon } from '@/components/mui'
import { SettingsRounded as SettingsRoundedIcon } from '@/components/mui'
import { InfoRounded as InfoRoundedIcon } from '@/components/mui'
import { HelpRounded as HelpRoundedIcon } from '@/components/mui'

const mainListItems = [
  { text: 'Home', icon: <HomeRoundedIcon />, path: '/' },
  { text: 'Moulding', icon: <PrecisionManufacturingRoundedIcon />, path: '/moulding' },
  { text: 'Flashing', icon: <FlashOnRoundedIcon /> },
  { text: 'QC', icon: <FactCheckRoundedIcon /> },
  { text: 'Packing', icon: <Inventory2RoundedIcon /> },
  { text: 'Dispatched', icon: <LocalShippingRoundedIcon /> },
]

const secondaryListItems = [
  { text: 'Settings', icon: <SettingsRoundedIcon /> },
  { text: 'About', icon: <InfoRoundedIcon /> },
  { text: 'Feedback', icon: <HelpRoundedIcon /> },
]

export default function MenuContent() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
      <List dense>
        {mainListItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
              disabled={item.text === 'Home'}
              selected={
                item.path !== undefined &&
                (item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname === item.path ||
                    location.pathname.startsWith(`${item.path}/`))
              }
              onClick={() => {
                if (item.path) {
                  navigate(item.path)
                }
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <List dense>
        {secondaryListItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Stack>
  )
}
