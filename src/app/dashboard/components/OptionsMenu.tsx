import * as React from 'react';
import { Box } from '@/components/mui'
import { Divider } from '@/components/mui'
import { Menu } from '@/components/mui'
import { MenuItem } from '@/components/mui'
import { ListItemText } from '@/components/mui'
import { ListItemIcon } from '@/components/mui'
import { LogoutRounded as LogoutRoundedIcon } from '@/components/mui'

interface OptionsMenuProps {
  children: React.ReactNode
}

export default function OptionsMenu({ children }: OptionsMenuProps) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <React.Fragment>
      <Box
        component="button"
        type="button"
        aria-label="Open account menu"
        aria-controls={open ? 'menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        className="mr-auto min-w-0 cursor-pointer border-0 bg-transparent p-0 text-left text-inherit"
      >
        {children}
      </Box>
      <Menu
        anchorEl={anchorEl}
        id="menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        transformOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'top' }}
        slotProps={{
          paper: {
            className: 'mb-3 p-0',
          },
          list: {
            className: 'p-1',
          },
        }}
      >
        <MenuItem className="my-0.5" onClick={handleClose}>
          Profile
        </MenuItem>
        <MenuItem className="my-0.5" onClick={handleClose}>
          My account
        </MenuItem>
        <Divider className="-mx-1 my-1" />
        <MenuItem className="my-0.5" onClick={handleClose}>
          Add another account
        </MenuItem>
        <MenuItem className="my-0.5" onClick={handleClose}>
          Settings
        </MenuItem>
        <Divider className="-mx-1 my-1" />
        <MenuItem className="my-0.5" onClick={handleClose}>
          <ListItemText>Logout</ListItemText>
          <ListItemIcon className="ml-auto min-w-0">
            <LogoutRoundedIcon fontSize="small" />
          </ListItemIcon>
        </MenuItem>
      </Menu>
    </React.Fragment>
  );
}
