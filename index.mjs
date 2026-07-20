import express from 'express';
import fetch from 'node-fetch';
import dotenv from "dotenv";
import { PeriodicTable } from "mendeleev";

dotenv.config();

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));


app.get('/', (req, res) => {
   res.render('index')
});

app.get('/ai', (req, res) => {
   res.render('ai')
});

app.get('/quantum', (req, res) => {
   res.render('quantum')
});

app.get('/robotics', (req, res) => {
   res.render('robotics')
});

app.get('/emerging', async (req, res) => {
   const url =
      "https://content.guardianapis.com/search" +
      "?section=technology" +
      "&order-by=newest" +
      "&page-size=4" +
      `&api-key=${process.env.GUARDIAN_API_KEY}`;
   const response = await fetch(url);
   const data = await response.json();

   const articles = data.response.results;

   const materials = [
      {
         element: PeriodicTable.getElement("Li"),
         use: "Rechargeable batteries"
      },
      {
         element: PeriodicTable.getElement("Si"),
         use: "Computer chips and solar panels"
      },
      {
         element: PeriodicTable.getElement("Co"),
         use: "Important for rechargeable batteries and high-performance alloys."
      },
      {
         element: PeriodicTable.getElement("Nd"),
         use: "Electric motors and wind turbines"
      }
   ];
   res.render("emerging", {
      articles, materials
   });
});

app.listen(3000, () => {
   console.log('server started');
});