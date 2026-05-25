const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("public"));

const PORT = 3000;const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.static("public"));

const PORT = 3000;

/* STOCK DATA */

const stocks = [

    {
        name:"Apple",
        symbol:"AAPL",
        price:195,
        profit:14,
        change:"+1.4%"
    },

    {
        name:"Tesla",
        symbol:"TSLA",
        price:175,
        profit:25,
        change:"+2.1%"
    },

    {
        name:"Amazon",
        symbol:"AMZN",
        price:186,
        profit:10,
        change:"-0.8%"
    },

    {
        name:"Google",
        symbol:"GOOGL",
        price:172,
        profit:18,
        change:"+1.6%"
    },

    {
        name:"Microsoft",
        symbol:"MSFT",
        price:420,
        profit:30,
        change:"+2.3%"
    }
];

/* API */

app.get("/stocks",(req,res)=>{

    res.json(stocks);
});

/* SERVER */

app.listen(PORT,()=>{

    console.log(
        `Server running on http://localhost:${PORT}`
    );
});

/* STOCK DATA */

const stocks = [

    {
        name:"Apple",
        symbol:"AAPL",
        price:195,
        profit:14,
        change:"+1.4%"
    },

    {
        name:"Tesla",
        symbol:"TSLA",
        price:175,
        profit:25,
        change:"+2.1%"
    },

    {
        name:"Amazon",
        symbol:"AMZN",
        price:186,
        profit:10,
        change:"-0.8%"
    },

    {
        name:"Google",
        symbol:"GOOGL",
        price:172,
        profit:18,
        change:"+1.6%"
    },

    {
        name:"Microsoft",
        symbol:"MSFT",
        price:420,
        profit:30,
        change:"+2.3%"
    }
];

/* API */

app.get("/stocks",(req,res)=>{

    res.json(stocks);
});

/* SERVER */

app.listen(PORT,()=>{

    console.log(
        `Server running on http://localhost:${PORT}`
    );
});