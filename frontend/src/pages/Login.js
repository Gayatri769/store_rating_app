import React, { useState } from 'react';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleInput = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const submitLogin = async e => {
    e.preventDefault();
    // ...login logic...
    // setError('Invalid credentials'); // Example error usage
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form
        onSubmit={submitLogin}
        className="card w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700" htmlFor="email">
            Email
          </label>
          <input
            className="input-field"
            type="email"
            name="email"
            id="email"
            value={form.email}
            onChange={handleInput}
            required
            placeholder="Enter your email"
          />
        </div>
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium text-gray-700" htmlFor="password">
            Password
            </label>
          <input
            className="input-field"
            type="password"
            name="password"
            id="password"
            value={form.password}
            onChange={handleInput}
            required
            placeholder="Enter your password"
          />
        </div>
        {error && <p className="form-error mb-4">{error}</p>}
        <button type="submit" className="btn-primary w-full">Login</button>
      </form>
    </div>
  );
};

export default Login;