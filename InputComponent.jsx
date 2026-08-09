function InputComponent({labelText,name,value, inputFunction, errorMessage}){
    return(
        <section className="input-part">
            <label htmlFor="name">
                {labelText} *
            </label>
            <input type="text"
             id={name}
             name={name} 
             value={value}
             onChange={inputFunction}   
             className={`input-part-input-container`} 
             aria-invalid={errorMessage !== ""} 
             aria-describedby={ errorMessage ? `${name}-error` : undefined }
             />
         <div className="error-container">
                 <div className={`explanation-container ${
                       errorMessage!=""? "red-container" : ""}`}>
                       <span className="explanation-part"
                             aria-hidden="true">
                        !
                       </span>
                </div>
                 <p className="error-part"
                    id={`${name}-error`}>
                    {errorMessage}</p>  
            </div>    
        </section>
    )
}