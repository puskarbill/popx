// Label is always positioned on the top border (material design style).
// No useState needed — label never moves, border highlights on focus.
const InputField = ({ label, name, type = 'text', value, onChange, placeholder = '' }) => (
  <div className="field">
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete="off"
    />
    <label htmlFor={name}>{label}</label>
  </div>
);

export default InputField;
