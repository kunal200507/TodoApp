class errorResponce extends Error{
    constructor(statusCode,errorMessage,errors=[]){
        super(errorMessage)
        this.statusCode=statusCode;
        this.message=errorMessage;
        this.errors=errors
        this.success = "false"

    }
};

export default errorResponce