import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useUser } from '../context/UserContext';

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [form, setForm] = useState({ email: '', password: '' });

  // Single handler for all fields — reads field name from e.target.name
  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleLogin = () => {
    // Save email to context so Account page can display it
    setUser((u) => ({ ...u, email: form.email }));
    navigate('/account');
  };

  return (
    <div className="auth-page">
      <h1>Signin to your PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <InputField name="email"    label="Email Address" placeholder="Enter email address" type="email"    value={form.email}    onChange={handleChange} />
      <InputField name="password" label="Password"      placeholder="Enter password"      type="password" value={form.password} onChange={handleChange} />

      <Button text="Login" variant="gray" onClick={handleLogin} />
    </div>
  );
};

export default Login;
