import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // caminho da API do trabalho anterior
  headers:{
    Authorization:"Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwYW1mcmVpdGFzQGdtYWlsLmNvbSIsInJvbGVzIjoiUk9MRV9BRE1JTiIsImlhdCI6MTc2MjgwMTQ2NiwiZXhwIjoxNzYyODg3ODY2fQ.by0QaFQdx1lcTEp-dXemkI0GvroZAhMSqh0pLyWb18Y"
  }
});

export default api;
