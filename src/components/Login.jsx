function Login({ onSignupClick }) {
  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Welcome Back!</h2>
        <p>Login to your 10 Minute School account.</p>

        <form>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <input
            type="password"
            placeholder="Enter your password"
          />

          <button type="submit">Login</button>
        </form>

       <p>
  Don't have an account?{' '}
 <span onClick={onSignupClick} style={{ color: 'blue', cursor: 'pointer' }}>
  Sign up
</span>
</p>
      </div>
    </div>
  )
}

export default Login