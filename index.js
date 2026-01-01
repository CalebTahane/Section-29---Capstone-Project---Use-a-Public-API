import express from "express"
import axios from "axios"
import bodyParser from "body-parser"

//Create  an express app and set the port number
const app = express() 
const port = 3000
const appId = "3c9603a194fe706578c7da8277755cb9"

//use the public folder for static files
app.use(express.static("public"))
app.use(bodyParser.urlencoded({ extended: true }))

app.get("/", async (req, res) => {
    const name = req.query.name || "yaounde"
    console.log(req.query)
    try {
        const result = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${appId}&units=metric`)
        const weatherData = {
            city: result.data.name,
            country: result.data.sys.country,
            temperature: result.data.main.temp,
            description: result.data.weather[0].description
        }
        res.render("index.ejs", { content : weatherData }) 
    } catch (error) {
        res.render("index.ejs", { content : { error: error.response?.data?.message }})
    }
})

//listen on the predefined port and start the server 
app.listen(port, () => {
    console.log(`App running on port ${port}`)
}) 