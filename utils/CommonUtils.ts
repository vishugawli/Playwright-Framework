import { error } from 'console';
import cryotoJs from 'crypto-js'

export default class CommonUtils {
    private secretKey : string;

    /**
     * Initializing SecretKey
     */
   /* constructor(){
        //this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";

        if(process.env.SECRET_KEY) {
            this.secretKey=process.env.SECRET_KEY;
        } else {
            throw new error("Please provide secret keywhile starting execution");
        }
    }*/
    constructor() {
    if (process.env.SECRET_KEY) {
        this.secretKey = process.env.SECRET_KEY;
    } else {
        throw new Error("Please provide secret key while starting execution");
    }
}


    /**
     * 
     * @param data Provide encrypted data from string
     * @returns 
     */
    public encryptData(data: string) {
        const encryptedData = cryotoJs.AES.encrypt(data, this.secretKey).toString();
            console.log(encryptedData);
            return encryptedData;
    }

    /**
     * 
     * @param encData Provide decrypted data in string format.
     * @returns 
     */
    public decryptData(encData : string) {
        const decryptedData = cryotoJs.AES.decrypt(encData, this.secretKey).toString(cryotoJs.enc.Utf8);
        return decryptedData;
    }
}