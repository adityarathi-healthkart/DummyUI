/**
 * Single MUI import surface for the app.
 * Feature and page files must import MUI from here, not from `@mui/*`.
 */
import type {} from '@mui/x-charts/themeAugmentation'
import type {} from '@mui/x-data-grid/themeAugmentation'
import type {} from '@mui/x-date-pickers/themeAugmentation'
import type {} from '@mui/x-tree-view/themeAugmentation'

export * from '@mui/material'
export type { TransitionProps } from '@mui/material/transitions'

export {
  CalendarTodayRounded,
  CheckBoxOutlineBlankRounded,
  CheckRounded,
  ChevronRightRounded,
  DashboardRounded,
  DarkModeRounded,
  DeleteRounded,
  DownloadRounded,
  EditRounded,
  FactCheckRounded,
  FlashOnRounded,
  HelpRounded,
  HomeRounded,
  InfoRounded,
  InsightsRounded,
  Inventory2Rounded,
  LightModeRounded,
  LocalShippingRounded,
  LogoutRounded,
  MenuRounded,
  MoreVertRounded,
  NavigateNextRounded,
  NotificationsRounded,
  PrecisionManufacturingRounded,
  RemoveRounded,
  SearchRounded,
  SettingsRounded,
  UnfoldMoreRounded,
  VisibilityRounded,
} from '@mui/icons-material'

export {
  BarChart,
  LineChart,
  PieChart,
  SparkLineChart,
  axisClasses,
  chartsGridClasses,
  legendClasses,
  lineClasses,
  useDrawingArea,
} from '@mui/x-charts'
export type { ChartsComponents } from '@mui/x-charts/themeAugmentation'

export { DataGrid, gridClasses as dataGridClasses } from '@mui/x-data-grid'
export type { GridCellParams, GridColDef, GridRowsProp } from '@mui/x-data-grid'
export type { DataGridComponents } from '@mui/x-data-grid/themeAugmentation'

export {
  DatePicker,
  LocalizationProvider,
  pickerDayClasses,
  useParsedFormat,
  usePickerContext,
  useSplitFieldProps,
  yearCalendarClasses,
} from '@mui/x-date-pickers'
export { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
export type { DatePickerFieldProps } from '@mui/x-date-pickers/DatePicker'
export type { PickerComponents } from '@mui/x-date-pickers/themeAugmentation'

export {
  RichTreeView,
  TreeItemContent,
  TreeItemIcon,
  TreeItemIconContainer,
  TreeItemLabel,
  TreeItemProvider,
  TreeItemRoot,
  useTreeItem,
} from '@mui/x-tree-view'
export type { UseTreeItemParameters } from '@mui/x-tree-view'
export type { TreeViewComponents } from '@mui/x-tree-view/themeAugmentation'
