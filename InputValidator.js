class InputValidator {
    constructor(formData) {
        this.formData = formData;

        this.errors = {
            firstName: "",
            secondName: "",
            email: "",
            queryType: "",
            message: "",
            consent: ""
        };
    }
    validateSubmitClick() {
        this.validateSubmitClickForField2("firstName");
        this.validateSubmitClickForField2("secondName");
        this.validateSubmitClickForField2("email");
        this.validateSubmitClickForField2("queryType");
        this.validateSubmitClickForField2("message");
        this.validateSubmitClickForField2("consent");

        return this.errors;
    }
    validateSubmitClickForField2(field) { 
        switch (field) { 
            case "firstName": 
            case "secondName": 
            if (this.formData[field].trim() === "") { 
                this.errors[field] = "This field is required"; 
            } else if (this.formData[field].endsWith("-")) { 
                this.errors[field] = '"-" as the last symbol is not allowed'; 
            } else { this.errors[field] = ""; } 
            break; 
            case "email": 
            if (this.formData.email.trim() === "") { 
                this.errors.email = "This field is required"; 
            } else if (!this.formData.email.includes("@")) { 
                this.errors.email = '"@" is required'; 
            } else if (!this.formData.email.includes(".")) { 
                this.errors.email = '"." is required'; } 
            else if(this.formData.email.endsWith("@")) { 
                this.errors.email = '"@" as the last symbol is not allowed';}
            else if(this.formData.email.endsWith(".")) { 
                this.errors.email = '"." as the last symbol is not allowed';}
                else { this.errors.email = ""; }
             break; 
                case "message": 
                if (this.formData.message.trim() === "") { 
                    this.errors.message = "This field is required"; } 
                    else { this.errors.message = ""; } break; 
            case "queryType": 
            if (this.formData.queryType === "") { 
                this.errors.queryType = "Please select a query type"; } 
                else { this.errors.queryType = ""; } break; 
            case "consent": 
            if (!this.formData.consent) { 
                this.errors.consent = "To submit this form, please consent to being contacted"; }
                else { this.errors.consent = ""; } 
                break; } 
        }
        validateSubmitClickForField(field) {
        switch (field) {
            case "firstName":
            case "secondName":
            case "email":
            case "message":
                if (this.formData[field].trim() === "") {
                    this.errors[field] = "This field is required";
                } else {
                    this.errors[field] = "";
                }
                break;

            case "queryType":
                if (this.formData.queryType === "") {
                    this.errors.queryType = "Please select a query type";
                } else {
                    this.errors.queryType = "";
                }
                break;

            case "consent":
                if (!this.formData.consent) {
                    this.errors.consent =
                        "To submit this form, please consent to being contacted";
                } else {
                    this.errors.consent = "";
                }
                break;
        }
    }
    validateLive(name, value) {
    if (name === "firstName" || name === "secondName") {

        // Alles außer Buchstaben, Leerzeichen, Apostroph und Bindestrich
        const match = value.match(/[^A-Za-zÄÖÜäöüß\s'-]/);

        if (match) {
            return `"${match[0]}" is not allowed`;
        }
    }
    if (value.includes("+")) {
    return "\"+\" is not allowed";
}
    if (this.countHyphens(value) >= 2) {
    return `Only one "${"-"}" is allowed`;
}
    return "";
}
validateLive2(name, value) {
    switch (name) {
        case "firstName":
        case "secondName":
            return this.validateLiveName(value);

        case "email":
            return this.validateLiveEmail(value);

        case "message":
            return this.validateLiveMessage(value);

        default:
            return "";
    }
}

validateLiveName(value) {
    if (value.startsWith("-")) 
        { return `"${value[0]}" as first symbol is not allowed`; }
    // Alles außer Buchstaben, Leerzeichen, Apostroph und Bindestrich
    const match = value.match(/[^A-Za-zÄÖÜäöüß\s'-]/);

    if (match) {
        return `"${match[0]}" is not allowed`;
    }

    if (value.includes("+")) {
        return "\"+\" is not allowed";
    }

    if (this.countHyphens(value) >= 2) {
        return `Only one "-" is allowed`;
    }

    return "";
}

validateLiveEmail(value) {
    // kommt später
    const match = value.match(/[+*/$?!{},[\]()\\;:'=\´´`]/);
    
    const firstSymbol = value[0]; 
    if ([".", "@", "{", "-"].includes(firstSymbol))
         { return `"${firstSymbol}" as first symbol is not allowed`; }

    if (match) {
        return `"${match[0]}" is not allowed`;
    }

    // Nur ein Punkt erlaubt
    if (this.countSigns(value, /\./g) >= 2) {
        return `Only one "." is allowed`;
    }

    // Nur ein @ erlaubt
    if (this.countSigns(value, /@/g) >= 2) {
        return `Only one "@" is allowed`;
    }
    // Zwischen "." und "@" muss mindestens ein Zeichen stehen 
     if (value.includes(".@")) { 
    return `"." and "@" cannot be next to each other`; 
    } 
    if (value.includes("@.")) { 
        return `"@" and "." cannot be next to each other`; 
    }
    return "";

}

validateLiveMessage(value) {
    // kommt später
    // Zeichen, mit denen die Nachricht nicht beginnen darf 
      const firstSymbolMatch = value.match(/^[?!\/{}()[\]\-+=.*#'`"§%&,]/);
       if (firstSymbolMatch) { 
        return `"${firstSymbolMatch[0]}" as the first symbol is not allowed`; 
     } // Sonderzeichen dürfen nicht zweimal direkt hintereinander vorkommen 
     const doubleSymbolMatch = value.match(/[?!\/{}()[\]\-+=.*#'`"§%&,]{2}/); 
     if (doubleSymbolMatch)  {
         return `"${doubleSymbolMatch[0]}" is not allowed twice in a row`; 
        } 
    return "";
}

countHyphens(value) {
    return (value.match(/-/g) || []).length;
}
countSigns(value,sign) {
    return (value.match(sign) || []).length;
}
    setFormData(newData){
        this.formData=newData;
    }
    getErrors(){
        return this.errors;
    }
}