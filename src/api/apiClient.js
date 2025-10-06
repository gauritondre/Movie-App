import axios from "axios";

const API_KEY = "a6b7729fb2f000e41083ec08da894ac2"; 

const tmdbClient = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: API_KEY,
    language: "en-US",
  },
});

export default tmdbClient;
