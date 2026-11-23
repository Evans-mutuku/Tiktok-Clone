import { AtSign, CloudUpload, Film, Hash, RefreshCw, Smartphone, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { RequireMockAuth } from '../components/auth/RequireMockAuth'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { Select } from '../components/ui/Select'
import { Switch } from '../components/ui/Switch'
import { Textarea } from '../components/ui/Textarea'
import { useDisclosure } from '../hooks/useDisclosure'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useToast } from '../hooks/useToast'
import { cn } from '../lib/cn'

const MAX_CAPTION = 2200
const MAX_SIZE_MB = 500

const visibilityOptions = [
  { value: 'public', label: 'Everyone' },
  { value: 'followers', label: 'Followers' },
  { value: 'private', label: 'Only me' },
]

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

function Dropzone({ onFile, error }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const handleFiles = (files) => {
    const file = files?.[0]
    if (file) onFile(file)
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFiles(e.dataTransfer.files)
      }}
      className={cn(
        'flex min-h-[22rem] flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors duration-150',
        dragging ? 'border-accent bg-accent/10' : 'border-border bg-surface hover:border-accent/50',
        error && 'border-danger',
      )}
    >
      <div className="flex size-16 items-center justify-center rounded-full bg-accent/15 text-accent">
        <CloudUpload aria-hidden="true" className="size-8" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-text">{dragging ? 'Drop to upload' : 'Select a video to upload'}</h2>
      <p className="mt-1 text-sm text-text-muted">Or drag and drop a file here</p>
      <ul className="mt-4 space-y-1 text-xs text-text-muted">
        <li>MP4 or WebM · 9:16 recommended</li>
        <li>Up to 10 minutes · {MAX_SIZE_MB} MB max</li>
      </ul>
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          handleFiles(e.target.files)
          e.target.value = ''
        }}
      />
      <Button className="mt-6" onClick={() => inputRef.current?.click()}>
        Select file
      </Button>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

function PhonePreview({ previewUrl, caption }) {
  return (
    <div className="mx-auto w-full max-w-[15rem]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-xl">
        {previewUrl ? (
          <video src={previewUrl} muted loop playsInline autoPlay controls={false} className="absolute inset-0 size-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent/30 via-fuchsia-500/20 to-transparent text-white/70">
            <Smartphone aria-hidden="true" className="size-8" />
            <span className="text-xs font-medium">Preview</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-10">
          <p className="text-[11px] font-bold text-white">@you.demo</p>
          <p className="line-clamp-2 text-[11px] text-white/90">{caption || 'Your caption will appear here'}</p>
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-text-muted">Preview</p>
    </div>
  )
}

function UploadForm() {
  const { toast } = useToast()
  const discard = useDisclosure()
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [fileError, setFileError] = useState(null)
  const [caption, setCaption] = useState('')
  const [visibility, setVisibility] = useState('public')
  const [allowComments, setAllowComments] = useState(true)
  const [allowRemix, setAllowRemix] = useState(true)
  const [posting, setPosting] = useState(false)

  // Release the local object URL when it changes or the page unmounts.
  useEffect(() => () => previewUrl && URL.revokeObjectURL(previewUrl), [previewUrl])

  const selectFile = (f) => {
    if (!f.type.startsWith('video/')) return setFileError('That file isn’t a video. Choose an MP4 or WebM file.')
    if (f.size > MAX_SIZE_MB * 1024 * 1024) return setFileError(`That file is over ${MAX_SIZE_MB} MB.`)
    setFileError(null)
    setFile(f)
    setPreviewUrl(URL.createObjectURL(f)) // local preview only; nothing is uploaded
    if (!caption) setCaption(f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '))
  }

  const reset = () => {
    setFile(null)
    setPreviewUrl(null)
    setCaption('')
    setVisibility('public')
    setAllowComments(true)
    setAllowRemix(true)
    setFileError(null)
  }

  const post = () => {
    setPosting(true)
    // TODO Phase 3 (upload): upload the file to Firebase Storage (resumable, with progress),
    // generate a thumbnail, then POST /videos with { videoUrl, storagePath, caption, visibility, ... }.
    setTimeout(() => {
      setPosting(false)
      toast('Demo only: nothing was uploaded yet', { variant: 'success' })
      reset()
    }, 1200)
  }

  const insert = (text) => setCaption((c) => (c.length + text.length <= MAX_CAPTION ? `${c}${c && !c.endsWith(' ') ? ' ' : ''}${text}` : c))

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
      <h1 className="text-2xl font-bold text-text">Upload video</h1>
      <p className="mt-1 text-sm text-text-muted">Post a video to your account</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="space-y-4">
          {file ? (
            <div className="flex flex-col gap-6 rounded-lg border border-border bg-surface p-5 sm:flex-row sm:items-start">
              <PhonePreview previewUrl={previewUrl} caption={caption} />
              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex items-start gap-3 rounded-md bg-surface-2 p-3">
                  <Film aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-text">{file.name}</p>
                    <p className="text-xs text-text-muted">{formatBytes(file.size)} · ready to post</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" leftIcon={<RefreshCw />} onClick={() => {
                    setFile(null)
                    setPreviewUrl(null)
                  }}
                >
                  Replace video
                </Button>
              </div>
            </div>
          ) : (
            <Dropzone onFile={selectFile} error={fileError} />
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            post()
          }}
          className="space-y-6 rounded-lg border border-border bg-surface p-5"
        >
          <div>
            <Textarea
              label="Caption"
              value={caption}
              maxLength={MAX_CAPTION}
              rows={5}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Describe your video. Add #hashtags and @mentions"
            />
            <div className="mt-2 flex gap-2">
              <Button variant="secondary" size="sm" leftIcon={<Hash />} onClick={() => insert('#')}>
                Hashtags
              </Button>
              <Button variant="secondary" size="sm" leftIcon={<AtSign />} onClick={() => insert('@')}>
                Mention
              </Button>
            </div>
          </div>

          <Select
            label="Who can watch this video"
            options={visibilityOptions}
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
          />

          <div className="space-y-4 rounded-md border border-border p-4">
            <Switch label="Allow comments" description="People can comment on this video" checked={allowComments} onChange={setAllowComments} />
            <Switch label="Allow remixes" description="People can reuse the sound and stitch your video" checked={allowRemix} onChange={setAllowRemix} />
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <Button variant="secondary" leftIcon={<Trash2 />} onClick={discard.open} disabled={!file && !caption}>
              Discard
            </Button>
            <Button type="submit" disabled={!file} loading={posting} className="sm:min-w-32">
              Post
            </Button>
          </div>
          {!file && <p className="-mt-3 text-right text-xs text-text-muted">Select a video to enable posting</p>}
        </form>
      </div>

      <Modal
        open={discard.isOpen}
        onClose={discard.close}
        size="sm"
        title="Discard this post?"
        description="The video and all edits will be removed."
        footer={
          <>
            <Button variant="secondary" onClick={discard.close} data-autofocus>
              Keep editing
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                reset()
                discard.close()
                toast('Post discarded')
              }}
            >
              Discard
            </Button>
          </>
        }
      />
    </div>
  )
}

export function UploadPage() {
  useDocumentTitle('Upload')
  return (
    <RequireMockAuth
      icon={<CloudUpload />}
      title="Log in to upload"
      description="You need an account to post videos."
    >
      <UploadForm />
    </RequireMockAuth>
  )
}
