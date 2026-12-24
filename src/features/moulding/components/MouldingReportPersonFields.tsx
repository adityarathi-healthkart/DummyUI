import { Box, Button, TextField, Typography } from '@/components/mui'
import type { MouldingNamedPerson } from '@/features/moulding/types/mouldingReport.types'
import MouldingFieldLabel from './MouldingFieldLabel'

interface MouldingReportPersonFieldsProps {
  group: 'foremen' | 'eics'
  label: string
  people: MouldingNamedPerson[]
  onPersonNameChange: (
    group: 'foremen' | 'eics',
    personId: string,
    name: string,
  ) => void
  onAddPerson: (group: 'foremen' | 'eics') => void
  onRemovePerson: (group: 'foremen' | 'eics', personId: string) => void
}

export default function MouldingReportPersonFields({
  group,
  label,
  people,
  onPersonNameChange,
  onAddPerson,
  onRemovePerson,
}: MouldingReportPersonFieldsProps) {
  return (
    <Box className="flex min-w-0 flex-1 flex-col gap-3">
      <Typography variant="h6" className="font-bold">
        {label}
      </Typography>
      {people.map((person, index) => {
        const fieldId = `moulding-create-${group}-${person.id}`
        return (
          <Box key={person.id} className="flex flex-wrap items-center gap-3">
            <Box className="flex items-center gap-2">
              <MouldingFieldLabel htmlFor={fieldId}>
                {`${label} ${index + 1}`}
              </MouldingFieldLabel>
              <TextField
                id={fieldId}
                size="small"
                value={person.name}
                onChange={(event) =>
                  onPersonNameChange(group, person.id, event.target.value)
                }
              />
            </Box>
            {people.length > 1 ? (
              <Button
                size="small"
                color="error"
                onClick={() => onRemovePerson(group, person.id)}
              >
                Remove {label}
              </Button>
            ) : null}
          </Box>
        )
      })}
      <Box>
        <Button variant="outlined" size="small" onClick={() => onAddPerson(group)}>
          Add {label}
        </Button>
      </Box>
    </Box>
  )
}
