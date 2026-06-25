function Loginpage({ setIsLogin, setUsername }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const username = e.target.username.value;
    const password = e.target.password.value;

    if (username !== "" && password !== "") {
      setUsername(username);
      setIsLogin(true);

      e.target.reset();
    } else {
      alert("Please enter Username and Password");
    }
  };

  return (
    <div className="login-page">
      <h1 className="login-logo">NETFLIX</h1>

      <div className="login-box">
        <h2>Login Page</h2>

        <p>Or get started with a new account.</p>

        <form onSubmit={handleSubmit} autoComplete="off">

          <input
            type="text"
            name="username"
            placeholder="Username"
            autoComplete="off"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            autoComplete="new-password"
          />

          <button type="submit">
            Submit
          </button>

        </form>
      </div>
    </div>
  );
}

export default Loginpage;