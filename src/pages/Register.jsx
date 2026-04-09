import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import RadioGroup from '../components/RadioGroup';
import Button from '../components/Button';
import { useUser } from '../context/UserContext';

const Register = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const [form, setForm] = useState({
    name: '', phone: '', email: '', password: '', company: '', agency: 'Yes',
  });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    setUser({ name: form.name, email: form.email });
    navigate('/account');
  };

  return (
    <div className="auth-page">
      <h1>Create your<br />PopX account</h1>

      <InputField name="name"     label="Full Name*"     placeholder="Marry Doe" value={form.name}     onChange={handleChange} />
      <InputField name="phone"    label="Phone number*"  placeholder="Marry Doe" value={form.phone}    onChange={handleChange} type="tel" />
      <InputField name="email"    label="Email address*" placeholder="Marry Doe" value={form.email}    onChange={handleChange} type="email" />
      <InputField name="password" label="Password*"      placeholder="Marry Doe" value={form.password} onChange={handleChange} type="password" />
      <InputField name="company"  label="Company name"   placeholder="Marry Doe" value={form.company}  onChange={handleChange} />

      <RadioGroup
        value={form.agency}
        onChange={(v) => setForm((f) => ({ ...f, agency: v }))}
      />

      <Button text="Create Account" onClick={handleSubmit} />
    </div>
  );
};

export default Register;
