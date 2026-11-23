import { Code, Copy, Download, Flag, QrCode, Send } from 'lucide-react'
import { useToast } from '../../hooks/useToast'
import { paths } from '../../lib/paths'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

const options = [
  { label: 'Send to friends', icon: Send },
  { label: 'Embed', icon: Code },
  { label: 'QR code', icon: QrCode },
  { label: 'Download', icon: Download },
  { label: 'Report', icon: Flag },
]

/** Share sheet (UI only). */
export function ShareModal({ video, open, onClose }) {
  const { toast } = useToast()
  if (!video) return null
  const url = `${window.location.origin}${paths.video(video.id)}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      toast('Link copied', { variant: 'success' })
    } catch {
      toast('Could not copy the link', { variant: 'error' })
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Share video" description={`@${video.author.username} · ${video.caption.slice(0, 60)}…`}>
      <ul className="grid grid-cols-5 gap-2 py-2">
        {options.map(({ label, icon: Icon }) => (
          <li key={label}>
            <button
              type="button"
              // TODO Phase 5 (engagement): real share actions + POST /videos/:id/share to bump shareCount
              onClick={() => toast(`${label} is coming in a later phase`)}
              className="flex w-full flex-col items-center gap-1.5 rounded-md p-1 text-center text-[11px] font-medium text-text-muted transition-colors duration-150 hover:text-text"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-surface-2 text-text transition-colors duration-150 hover:bg-border">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              {label}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center gap-2 rounded-md border border-border bg-surface-2 p-1.5 pl-3">
        <label htmlFor="share-link" className="sr-only">
          Video link
        </label>
        <input id="share-link" readOnly value={url} onFocus={(e) => e.target.select()} className="min-w-0 flex-1 bg-transparent text-sm text-text-muted focus:outline-none" />
        <Button size="sm" leftIcon={<Copy />} onClick={copy}>
          Copy
        </Button>
      </div>
    </Modal>
  )
}
