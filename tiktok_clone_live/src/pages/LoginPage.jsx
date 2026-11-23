import { AuthForm } from '../components/auth/AuthForm'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function LoginPage() {
  useDocumentTitle('Log in')
  return <AuthForm mode="login" />
}
