import { AuthForm } from '../components/auth/AuthForm'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function SignupPage() {
  useDocumentTitle('Sign up')
  return <AuthForm mode="signup" />
}
