//importamos axios
import axios from 'axios';

export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  //si llegase a tardar mas de 10segunditos marca un error
  timeout: 10000, 
});
