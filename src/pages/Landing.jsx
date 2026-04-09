import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Landing = () => {
  const navigate = useNavigate();

  return (
    // justify-content: flex-end pushes the bottom card down naturally —
    // no empty spacer div needed
    <div className="landing">
      <div className="landing-bottom">
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>
        <Button text="Create Account"           onClick={() => navigate('/register')} />
        <Button text="Already Registered? Login" onClick={() => navigate('/login')}   variant="secondary" />
      </div>
    </div>
  );
};

export default Landing;
