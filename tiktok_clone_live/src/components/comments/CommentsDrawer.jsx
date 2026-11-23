import { usePreviewFlags } from '../../hooks/usePreviewFlags'
import { useIsDesktop } from '../../hooks/useMediaQuery'
import { formatCount } from '../../lib/formatCount'
import { Drawer } from '../ui/Drawer'
import { CommentsPanel } from './CommentsPanel'

/** Bottom sheet on mobile, right-hand panel on desktop. */
export function CommentsDrawer({ video, open, onClose }) {
  const isDesktop = useIsDesktop()
  const { loading, empty } = usePreviewFlags()
  if (!video) return null

  return (
    <Drawer
      open={open}
      onClose={onClose}
      side={isDesktop ? 'right' : 'bottom'}
      title={`${formatCount(video.comments)} comments`}
    >
      <CommentsPanel key={video.id} video={video} loading={loading} forceEmpty={empty} />
    </Drawer>
  )
}
