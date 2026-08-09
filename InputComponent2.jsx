function InputComponent2({
  labelText,
  name,
  value,
  inputFunction,
  
  multiline = false
}) {
  return (
    <section className="input-part">
      <label>{labelText} *</label>

      {multiline ? (
        <textarea
          name={name}
          value={value}
          onChange={inputFunction}
          className={`input-part-input-container`}
        />
      ) : (
        <input
          type="text"
          name={name}
          value={value}
          onChange={inputFunction}
          className={`input-part-input-container`}
        />
      )}
    </section>
  );
}