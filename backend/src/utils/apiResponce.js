class apiResponce{
    constructor(statusCode,responceMessage,data){
        this.statusCode=statusCode;
        this.responceMessage=responceMessage;
        this.data=data;
        this.success= statusCode<400
    }
};

export default apiResponce