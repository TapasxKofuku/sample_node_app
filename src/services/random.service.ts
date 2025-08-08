import axios from 'axios';
export const country = async () => {
  try {
 const res = axios.get('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson');
 const response = await res;
    return response.data;
  } 
  catch (error: any) {
    console.error('Error fetching country:', error.message);
    throw error;
  }
};