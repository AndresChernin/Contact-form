function NameSection({formData, inputFunction, firstNameError, secondNameError}){
    return(
        <section className="name-section-part">
        <InputComponent
        labelText="First Name"
        name="firstName"
        value={formData.firstName}
        inputFunction={inputFunction}
        errorMessage={firstNameError}
      />

      <InputComponent
        labelText="Second Name"
        name="secondName"
        value={formData.secondName}
        inputFunction={inputFunction}
        errorMessage={secondNameError}
      />
        </section>
    )
}