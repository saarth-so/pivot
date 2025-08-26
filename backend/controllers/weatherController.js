import axios from 'axios';
import Search from '../models/Search.js';

//Fetch Weather for a city
export const getWeather = async(req, res) => {
    const city = req.params.city
    try {
        const apiKey = process.env.WEATHER_API_KEY;
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );
    
    const weatherData = {
        city: response.data.name,
        temperature: response.data.main.temp,
        description: response.data.weather[0].description
    };

    const search = new Search(weatherData);
    await search.save()

    res.json(weatherData);
    } catch (err) {
      res.status(500).json({error: "City not found"})  
    }
};

export const getHistory = async (req, res) => {
    try {
        const history = await Search.find().sort({date: -1}).limit(10);
        res.json(history);
    } catch (err) {
        res.status(500).json({error: "Could not fetch history"});
    }
};