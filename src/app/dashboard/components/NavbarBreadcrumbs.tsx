import { useLocation } from 'react-router-dom'
import { styled } from '@/components/mui'
import { Typography } from '@/components/mui'
import { Breadcrumbs, breadcrumbsClasses } from '@/components/mui'
import { NavigateNextRounded as NavigateNextRoundedIcon } from '@/components/mui'

const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
  margin: theme.spacing(1, 0),
  [`& .${breadcrumbsClasses.separator}`]: {
    color: (theme.vars || theme).palette.action.disabled,
    margin: 1,
  },
  [`& .${breadcrumbsClasses.ol}`]: {
    alignItems: 'center',
  },
}));

export default function NavbarBreadcrumbs() {
  const location = useLocation()
  const currentPage =
    location.pathname === '/moulding/create'
      ? 'Create Moulding Report'
      : /\/moulding\/[^/]+\/edit$/.test(location.pathname)
        ? 'Edit Moulding Report'
        : location.pathname.startsWith('/moulding/')
          ? 'View Moulding Report'
          : location.pathname.startsWith('/moulding')
            ? 'Moulding'
            : 'Home'

  return (
    <StyledBreadcrumbs
      aria-label="breadcrumb"
      separator={<NavigateNextRoundedIcon fontSize="small" />}
    >
      <Typography variant="body1">Dashboard</Typography>
      <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 600 }}>
        {currentPage}
      </Typography>
    </StyledBreadcrumbs>
  );
}
