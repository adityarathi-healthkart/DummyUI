import * as React from 'react';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { useForkRef } from '@/components/mui'
import { Button } from '@/components/mui'
import { CalendarTodayRounded as CalendarTodayRoundedIcon } from '@/components/mui'
import { AdapterDayjs } from '@/components/mui'
import { LocalizationProvider } from '@/components/mui'
import type { DatePickerFieldProps } from '@/components/mui'
import { DatePicker } from '@/components/mui'
import {
  useParsedFormat,
  usePickerContext,
  useSplitFieldProps,
} from '@/components/mui'
import { formatDate } from '@/lib'

function ButtonField(props: DatePickerFieldProps) {
  const { forwardedProps } = useSplitFieldProps(props, 'date');
  const pickerContext = usePickerContext();
  const handleRef = useForkRef(pickerContext.triggerRef, pickerContext.rootRef);
  const parsedFormat = useParsedFormat();
  const valueStr =
    pickerContext.value == null
      ? parsedFormat
      : pickerContext.value.format(pickerContext.fieldFormat);

  return (
    <Button
      {...forwardedProps}
      variant="outlined"
      ref={handleRef}
      size="small"
      startIcon={<CalendarTodayRoundedIcon fontSize="small" />}
      sx={{ minWidth: 'fit-content' }}
      onClick={() => pickerContext.setOpen((prev) => !prev)}
    >
      {pickerContext.label ?? valueStr}
    </Button>
  );
}

interface CustomDatePickerProps {
  value?: Dayjs | null
  onChange?: (value: Dayjs | null) => void
  emptyLabel?: string
}

export default function CustomDatePicker({
  value: valueProp,
  onChange,
  emptyLabel,
}: CustomDatePickerProps) {
  const isControlled = valueProp !== undefined
  const [internalValue, setInternalValue] = React.useState<Dayjs | null>(
    dayjs('2023-04-17'),
  );
  const value = isControlled ? valueProp : internalValue

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        value={value}
        label={
          value == null
            ? (emptyLabel ?? null)
            : formatDate(value.format('YYYY-MM-DD'))
        }
        onChange={(newValue) => {
          if (!isControlled) {
            setInternalValue(newValue)
          }
          onChange?.(newValue)
        }}
        slots={{ field: ButtonField }}
        slotProps={{
          nextIconButton: { size: 'small' },
          previousIconButton: { size: 'small' },
        }}
        views={['day', 'month', 'year']}
      />
    </LocalizationProvider>
  );
}
