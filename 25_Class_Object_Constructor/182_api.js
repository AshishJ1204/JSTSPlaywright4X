class APIClient {

    constructor(baseURL){
        this.baseURL = baseURL;
    }
        ashish(path){
            return this.baseURL +" has path as " + path;
        }
}
    let staging = new APIClient("https://staging.api.com"); // staging is variable 
    // that stores the object created from the APIClient class.
    let prod = new APIClient("https://prod.api.com");
    console.log(staging.ashish("/users"));
    console.log(prod.ashish("/prod/users"));
