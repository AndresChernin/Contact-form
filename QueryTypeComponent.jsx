function QueryTypeComponent({labelText, value, inputFunction, errorMessage }) {
  return (
    <fieldset className="query-type-part"
    aria-describedby={ errorMessage ? "queryType-error" : undefined } 
    aria-invalid={errorMessage !== ""}>
      <legend>{labelText} *</legend>

      <div className="query-options">
        <label
           className={`query-option ${
           value === "general" ? "query-option-selected" : ""}`}
         >
          <input
            type="radio"
            name="queryType"
            value="general"
            checked={value === "general"}
            onChange={inputFunction}
            className="query-type-input-part"
          />
          General Enquiry
        </label>

        <label
              className={`query-option ${
              value === "support" ? "query-option-selected" : ""}`}>
          <input
            type="radio"
            name="queryType"
            value="support"
            checked={value === "support"}
            onChange={inputFunction}
            className="query-type-input-part"
          />
          Support Request
        </label>
      </div>
      <div className="error-container">
                 <div className={`explanation-container ${
                       errorMessage!=""? "red-container" : ""}`}>
                       <span className="explanation-part"
                       aria-hidden="true">
                        !
                       </span>
                </div>
                 <p className="error-part"
                 id="queryType-error">
                  {errorMessage}</p>  
            </div>    
    </fieldset>
  );
}