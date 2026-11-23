import { Bell, BellOff, CheckCheck } from 'lucide-react'
import { useState } from 'react'
import { RequireMockAuth } from '../components/auth/RequireMockAuth'
import { NotificationItem, NotificationSkeleton } from '../components/notifications/NotificationItem'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Tabs } from '../components/ui/Tabs'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { notifications as mockNotifications } from '../mocks/notifications'

const filters = [
  { value: 'all', label: 'All', match: () => true },
  { value: 'likes', label: 'Likes', match: (n) => n.type === 'like' },
  { value: 'comments', label: 'Comments', match: (n) => n.type === 'comment' || n.type === 'reply' },
  { value: 'follows', label: 'Follows', match: (n) => n.type === 'follow' },
]

const emptyCopy = {
  all: ['No notifications yet', 'When people like, comment on or follow you, you’ll see it here.'],
  likes: ['No likes yet', 'Likes on your videos will show up here.'],
  comments: ['No comments yet', 'Comments and replies on your videos will show up here.'],
  follows: ['No new followers', 'When someone follows you, you’ll see it here.'],
}

function Group({ title, items, onRead }) {
  if (!items.length) return null
  return (
    <section aria-label={title}>
      <h2 className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-text-muted">{title}</h2>
      <ul className="space-y-0.5">
        {items.map((n) => (
          <NotificationItem key={n.id} notification={n} onOpen={() => onRead(n.id)} />
        ))}
      </ul>
    </section>
  )
}

function NotificationsList() {
  const { loading, empty } = usePreviewFlags()
  const [filter, setFilter] = useState('all')
  // TODO Phase 5 (engagement): GET /notifications + PATCH /notifications/read
  const [items, setItems] = useState(() => (empty ? [] : mockNotifications))

  const match = filters.find((f) => f.value === filter).match
  const visible = items.filter(match)
  const unread = items.filter((n) => !n.read).length

  const markRead = (id) => setItems((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n)))
  const markAllRead = () => setItems((list) => list.map((n) => ({ ...n, read: true })))

  let body
  if (loading) {
    body = (
      <div role="status" aria-label="Loading notifications" className="pt-2">
        {Array.from({ length: 7 }, (_, i) => (
          <NotificationSkeleton key={i} />
        ))}
      </div>
    )
  } else if (!visible.length) {
    const [title, description] = emptyCopy[filter]
    body = <EmptyState icon={<BellOff />} title={title} description={description} />
  } else {
    body = (
      <>
        <Group title="New" items={visible.filter((n) => !n.read)} onRead={markRead} />
        <Group title="Earlier" items={visible.filter((n) => n.read)} onRead={markRead} />
      </>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 lg:py-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-text">Notifications</h1>
        <Button variant="ghost" size="sm" leftIcon={<CheckCheck />} onClick={markAllRead} disabled={!unread || loading}>
          Mark all as read
        </Button>
      </div>

      <div className="no-scrollbar -mx-4 mt-4 overflow-x-auto px-4">
        <Tabs
          variant="pill"
          label="Filter notifications"
          idPrefix="notif-tab"
          value={filter}
          onChange={setFilter}
          tabs={filters.map(({ value, label }) => ({ value, label }))}
        />
      </div>

      <div role="tabpanel" aria-labelledby={`notif-tab-${filter}`} className="mt-2">
        {body}
      </div>
    </div>
  )
}

export function NotificationsPage() {
  useDocumentTitle('Notifications')
  return (
    <RequireMockAuth icon={<Bell />} title="Log in to see notifications" description="Likes, comments and new followers will show up here.">
      <NotificationsList />
    </RequireMockAuth>
  )
}
