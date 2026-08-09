function SuccessComponent({succesImg, showPart}){
    return(
        <section className={`success-part ${
                     showPart? "show-success-part" : ""}`}
                     role="status" 
                     aria-live="polite" 
                     aria-atomic="true">
           <div className="message-sent-container"> 
            <img
                className="success-check"
                src={succesImg}
                alt=""
                aria-hidden="true"
            />
            <p className="message-send-part">Message Sent!</p>
            </div>
            <p className="thanks-part">Thanks for completing the form. We'll be in touch soon!</p>
        </section>
    )
}