import { useEffect, useState } from 'react'
import { Button } from '@/components/mui'
import {
  clearInstallPrompt,
  getInstallPrompt,
  subscribeInstallPrompt,
  type BeforeInstallPromptEvent,
} from '@/lib/pwaInstall'

export default function InstallButton() {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(getInstallPrompt)

  useEffect(() => subscribeInstallPrompt(() => {
    setInstallEvent(getInstallPrompt())
  }), [])

  if (!installEvent) {
    return null
  }

  const install = async () => {
    await installEvent.prompt()
    await installEvent.userChoice
    clearInstallPrompt()
  }

  return (
    <Button
      variant="contained"
      className="fixed right-4 top-4 z-50"
      onClick={() => {
        void install()
      }}
    >
      Install app
    </Button>
  )
}
