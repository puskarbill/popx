const RadioGroup = ({ value, onChange }) => (
  <div className="radio-group">
    <p>Are you an Agency?*</p>
    <div className="radio-options">
      {['Yes', 'No'].map((opt) => (
        <label key={opt} className="radio-option">
          <input
            type="radio"
            name="agency"
            value={opt}
            checked={value === opt}
            onChange={() => onChange(opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  </div>
);

export default RadioGroup;
