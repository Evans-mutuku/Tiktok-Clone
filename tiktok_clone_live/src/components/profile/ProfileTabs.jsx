import { Clapperboard, Heart, Lock } from 'lucide-react'
import { Tabs } from '../ui/Tabs'

export function ProfileTabs({ value, onChange, isOwn, videoCount }) {
  return (
    <Tabs
      label="Profile content"
      idPrefix="profile-tab"
      value={value}
      onChange={onChange}
      className="sticky top-14 z-10 bg-bg/95 backdrop-blur md:top-16"
      tabs={[
        { value: 'videos', label: 'Videos', icon: <Clapperboard aria-hidden="true" />, count: videoCount },
        { value: 'liked', label: 'Liked', icon: isOwn ? <Heart aria-hidden="true" /> : <Lock aria-hidden="true" /> },
      ]}
    />
  )
}
