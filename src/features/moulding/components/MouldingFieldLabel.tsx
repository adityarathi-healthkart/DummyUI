import { Typography } from '@/components/mui'

interface MouldingFieldLabelProps {
  htmlFor?: string
  children: string
}

export default function MouldingFieldLabel({
  htmlFor,
  children,
}: MouldingFieldLabelProps) {
  return (
    <Typography
      component="label"
      htmlFor={htmlFor}
      className="shrink-0 whitespace-nowrap text-xs font-bold"
    >
      {children}
    </Typography>
  )
}
