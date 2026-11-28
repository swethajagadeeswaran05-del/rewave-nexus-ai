import { useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Leaf, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand.jsx'

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register'
  const [showPassword, setShowPassword] = useState(false)
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '', role: 'artisan' })
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  const update = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
    setErrors((current) => ({ ...current, [event.target.name]: '' }))
    setNotice('')
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (isRegister && values.name.trim().length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.'
    if (values.password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (isRegister && values.password !== values.confirm) nextErrors.confirm = 'Passwords do not match.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setNotice('Your details are valid. Account access is not connected yet, so nothing was submitted or saved.')
  }

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-top"><Brand light /><Link to="/" className="auth-back"><ArrowLeft size={16} /> Back home</Link></div>
        <div className="auth-art">
          <div className="auth-thread thread-a" /><div className="auth-thread thread-b" /><div className="auth-thread thread-c" />
          <div className="auth-art-caption"><span>REUSE IS A FORM OF CARE</span><Leaf size={20} /></div>
        </div>
        <div className="auth-quote"><p>Every thread has a future when creative hands bring it to life.</p><span>A REWAVE DESIGN PRINCIPLE</span></div>
      </section>
      <section className="auth-form-side">
        <div className="auth-mobile-brand"><Brand /></div>
        <div className="auth-form-wrap">
          <div className="auth-heading">
            <span className="auth-icon"><ShieldCheck size={19} /></span>
            <p className="eyebrow">{isRegister ? 'JOIN THE COMMUNITY' : 'WELCOME BACK'}</p>
            <h1>{isRegister ? 'Create your account.' : 'Good to see you.'}</h1>
            <p>{isRegister ? 'Let’s build a more thoughtful textile future together.' : 'Sign in to continue to your ReWave workspace.'}</p>
          </div>
          <form className="auth-form" onSubmit={submit} noValidate>
            {isRegister && (
              <>
                <label className="form-field">Your name
                  <input name="name" value={values.name} onChange={update} placeholder="e.g. Anjali Devi" autoComplete="name" aria-invalid={Boolean(errors.name)} />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </label>
                <label className="form-field">I’m here as
                  <select name="role" value={values.role} onChange={update}>
                    <option value="artisan">An artisan maker</option>
                    <option value="shopper">A conscious shopper</option>
                    <option value="partner">A community partner</option>
                  </select>
                </label>
              </>
            )}
            <label className="form-field">Email address
              <input name="email" type="email" value={values.email} onChange={update} placeholder="you@example.com" autoComplete="email" aria-invalid={Boolean(errors.email)} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
            <label className="form-field">Password
              <span className="password-input">
                <input name="password" aria-label="Password" type={showPassword ? 'text' : 'password'} value={values.password} onChange={update} placeholder="At least 8 characters" autoComplete={isRegister ? 'new-password' : 'current-password'} aria-invalid={Boolean(errors.password)} />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </span>
              {errors.password && <span className="field-error">{errors.password}</span>}
            </label>
            {isRegister && <label className="form-field">Confirm password
              <input name="confirm" aria-label="Confirm password" type={showPassword ? 'text' : 'password'} value={values.confirm} onChange={update} placeholder="Enter your password again" autoComplete="new-password" aria-invalid={Boolean(errors.confirm)} />
              {errors.confirm && <span className="field-error">{errors.confirm}</span>}
            </label>}
            {!isRegister && <div className="form-between"><label className="checkbox-field"><input type="checkbox" /> Keep me signed in</label><button type="button" className="link-button" onClick={() => setNotice('Password reset is not available until account services are connected.')}>Forgot password?</button></div>}
            <button type="submit" className="button button-dark button-full">{isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={17} /></button>
            {notice && <p className="auth-notice" role="status">{notice}</p>}
          </form>
          <p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to ReWave?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create an account'}</Link></p>
          <p className="auth-privacy">Your information deserves care. Account data is not collected in this prototype.</p>
          <button type="button" className="auth-workspace-link" onClick={() => navigate('/dashboard')}>Explore the demo workspace <ArrowRight size={14} /></button>
        </div>
      </section>
    </div>
  )
}
