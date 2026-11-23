import { createBrowserRouter } from 'react-router-dom'
import { AuthLayout } from '../layouts/AuthLayout'
import { MainLayout } from '../layouts/MainLayout'
import { MinimalLayout } from '../layouts/MinimalLayout'
import { ExplorePage } from '../pages/ExplorePage'
import { FollowingPage } from '../pages/FollowingPage'
import { ForYouPage } from '../pages/ForYouPage'
import { HashtagPage } from '../pages/HashtagPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { NotificationsPage } from '../pages/NotificationsPage'
import { OnboardingPage } from '../pages/OnboardingPage'
import { ProfilePage } from '../pages/ProfilePage'
import { SettingsPage } from '../pages/SettingsPage'
import { SignupPage } from '../pages/SignupPage'
import { UploadPage } from '../pages/UploadPage'
import { VideoDetailPage } from '../pages/VideoDetailPage'
import { RootLayout } from './RootLayout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <MainLayout variant="feed" />,
        children: [
          { index: true, element: <ForYouPage /> },
          { path: 'following', element: <FollowingPage /> },
        ],
      },
      {
        element: <MainLayout />,
        children: [
          { path: 'explore', element: <ExplorePage /> },
          { path: 'tag/:name', element: <HashtagPage /> },
          { path: 'video/:id', element: <VideoDetailPage /> },
          { path: 'upload', element: <UploadPage /> },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'settings', element: <SettingsPage /> },
          // React Router can't match "/@:username" directly, so ProfilePage checks for the "@" itself.
          { path: ':handle', element: <ProfilePage /> },
        ],
      },
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'signup', element: <SignupPage /> },
          { path: 'onboarding', element: <OnboardingPage /> },
        ],
      },
      {
        element: <MinimalLayout />,
        children: [{ path: '*', element: <NotFoundPage /> }],
      },
    ],
  },
])
