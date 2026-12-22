function Signup() {
  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Create an Account</h2>
        <p>Join 10 Minute School today!</p>

        <form>
          <input
            type="text"
            placeholder="Enter your full name"
          />

          <input
            type="email"
            placeholder="Enter your email"
          />

          <input
            type="password"
            placeholder="Create a password"
          />

          <button type="submit">Sign Up</button>
        </form>

        <p>Already have an account? Login</p>
      </div>
    </div>
  )
}

export default Signup