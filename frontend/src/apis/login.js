import axios from "axios";
const backendUrl = "http://localhost:3000/";

const loginApi=async(status,data)=>{
try {
    const response=await axios.post(`${backendUrl}user/${status}`,data);
    
    return response.data;
} catch (error) {
    console.log("error in loginApi",error);
}

}
export default loginApi;