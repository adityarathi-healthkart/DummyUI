import { createBrowserRouter, Navigate, RouterProvider, useParams } from 'react-router-dom'
import Dashboard from './dashboard/Dashboard'
// import MainGrid from './dashboard/components/MainGrid'
import {
  MouldingReportCreatePage,
  MouldingReportListPage,
  MouldingReportViewPage,
} from '@/features/moulding'

function MouldingReportEditRoute() {
  const { id } = useParams()
  return <MouldingReportCreatePage key={id} />
}

function MouldingReportViewRoute() {
  const { id } = useParams()
  return <MouldingReportViewPage key={id} />
}

const router = createBrowserRouter([
  {
    element: <Dashboard />,
    children: [
      // { path: '/', element: <MainGrid /> },
      { path: '/', element: <Navigate to="/moulding" replace /> },
      { path: '/moulding', element: <MouldingReportListPage /> },
      { path: '/moulding/create', element: <MouldingReportCreatePage key="create" /> },
      { path: '/moulding/:id/edit', element: <MouldingReportEditRoute /> },
      { path: '/moulding/:id', element: <MouldingReportViewRoute /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
