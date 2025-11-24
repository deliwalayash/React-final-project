import axios from "axios";

const api=axios.create({
    baseURL:"https://api.themoviedb.org/3",
    params:{
        api_key:"23990e54b46cf85072f3f9263f54a629"
    }
})

export const getData=()=>{
    return api.get("/discover/movie")
}
