// type="button" prevents accidental form submission when used inside a <form>
const Button = ({ text, onClick, variant = 'primary' }) => (
  <button type="button" className={`btn btn-${variant}`} onClick={onClick}>
    {text}
  </button>
);

export default Button;
