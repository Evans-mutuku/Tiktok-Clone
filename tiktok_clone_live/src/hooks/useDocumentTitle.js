import { useEffect } from 'react'
import { APP_NAME } from '../lib/brand'

/** Sets "<title> · APP_NAME" (helps screen-reader users know which page loaded). */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME
  }, [title])
}
