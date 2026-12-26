import { Avatar } from '@/components/mui'
import { Drawer } from '@/components/mui'
import { Box } from '@/components/mui'
import { Stack } from '@/components/mui'
import { Typography } from '@/components/mui'
import MenuContent from './MenuContent'
import OptionsMenu from './OptionsMenu'

export default function SideMenu() {
  return (
    <Drawer
      variant="permanent"
      className="hidden w-[200px] shrink-0 md:block"
      slotProps={{
        paper: {
          className: 'box-border w-[200px]',
        },
      }}
    >
      <Box className="mt-[calc(var(--template-frame-height,0px)+4px)] flex h-full flex-col overflow-auto">
        <MenuContent />
      </Box>
      <Stack
        direction="row"
        className="items-center gap-2 border-t border-neutral-200 p-4 dark:border-neutral-700"
      >
        <Avatar
          sizes="small"
          alt="Dummy"
          src="/static/images/avatar/dummy_profile.jpg"
          className="h-9 w-9"
        />
        <OptionsMenu>
          <Typography variant="body2" className="font-medium leading-4">
            Dummy
          </Typography>
          <Typography variant="caption" color="text.secondary">
            dummy@gmail.com
          </Typography>
        </OptionsMenu>
      </Stack>
    </Drawer>
  )
}
