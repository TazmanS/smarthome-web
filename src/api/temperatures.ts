import { http } from "./http"


export const getTemperature = async () => {
    const res = await http.get('/temperatures');
    return res.data;
}