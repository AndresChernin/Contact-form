function ConsentComponent({ value, inputFunction, errorMessage }) {
    return (
        <section className="consent-part">
            <label className="consent-label"
            htmlFor="consent">
                <input
                    id="consent"
                    type="checkbox"
                    name="consent"
                    checked={value}
                    onChange={inputFunction}
                    aria-invalid={errorMessage !== ""} 
                    aria-describedby={ errorMessage ? "consent-error" : undefined }
                />

                I consent to being contacted by the team *
            </label>
            <div className="error-container">
                 <div className={`explanation-container ${
                       errorMessage!=""? "red-container" : ""}`}>
                       <span className="explanation-part"
                       aria-hidden="true">
                        !
                       </span>
                </div>
                 <p className="error-part"
                 id="consent-error">
                    {errorMessage}</p>  
            </div>    
        </section>
    );
}