import axios from 'axios';

export default axios.create({
  baseURL: 'http://localhost:5000/api', // Yahan port 5000 hona lazmi hai
});