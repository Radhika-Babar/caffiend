import { useState } from "react"
import { useAuth } from "../context/Authcontext"
export default function Authentication(props) {
  const { handleCloseModal } = props
  const [isRegistration, setIsRegistration] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authenticating, setAuthenticating] = useState(false)
  const [error, setError] = useState(null)

  const { signup, login } = useAuth()

  async function handleAuthetincate() {
    if (!email || !email.includes('@') || !password || password.length < 6 || authenticating) {
      return
    }
    try {
      setAuthenticating(true)
      setError(null)

      if (isRegistration) {
        // register a user
        await signup(email, password)
      }
      else {
        // login a user
        await login(email, password)
      }
      handleCloseModal()
    } catch (error) {
      console.log(error.message)
      setError(error.message)
    } finally {
      setAuthenticating(false)
    }
  }
  return (
    <>
      <h2 className="sign-up-text">{isRegistration ? 'Sign up' : 'Login'}</h2>
      <p>{isRegistration ? 'Create an Account' : 'Sign in to your Account'}</p>
      {error && (
                <p>❌ {error}</p>
            )}
      <input onChange={(e) => { setEmail(e.target.value) }} placeholder="Email" />
      <input onChange={(e) => { setPassword(e.target.value) }} type="password" placeholder="*********" />
      <button onClick={handleAuthetincate}><p>{authenticating ? 'Authenticating..':'Submit'}</p></button>
      <hr />
      <div className="register-content">
        <p>{isRegistration ? 'Already have an Account?' : 'Don\t have an Acoount?'}</p>
        <button onClick={() => { setIsRegistration(!isRegistration) }}><p>{isRegistration ? 'Sign up' : 'Login'}</p></button>
      </div>
    </>
  )
}