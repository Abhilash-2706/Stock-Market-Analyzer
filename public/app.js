let stocks = [];

/* FETCH STOCKS */

async function fetchStocks(){

    const response =
        await fetch("/stocks");

    stocks =
        await response.json();

    displayStocks(stocks);

    createChart();
}

/* DISPLAY STOCKS */

function displayStocks(data){

    const container =
        document.getElementById(
            "stockContainer"
        );

    container.innerHTML = "";

    data.forEach(stock=>{

        const color =
            stock.change.includes("-")
            ?
            "#ff4d4d"
            :
            "#00ff88";

        container.innerHTML += `

            <div class="stock-card">

                <h2>${stock.name}</h2>

                <p>
                    <strong>Symbol:</strong>
                    ${stock.symbol}
                </p>

                <p>
                    <strong>Price:</strong>
                    $${stock.price}
                </p>

                <p>
                    <strong>Profit:</strong>
                    ${stock.profit}%
                </p>

                <p style="color:${color}">
                    <strong>Change:</strong>
                    ${stock.change}
                </p>

            </div>
        `;
    });
}

/* SEARCH */

function searchStock(){

    const value =

        document
        .getElementById(
            "searchInput"
        )
        .value
        .toLowerCase();

    const filtered =

        stocks.filter(stock=>

            stock.name
            .toLowerCase()
            .includes(value)
        );

    displayStocks(filtered);
}

/* SORT */

function sortStocks(){

    const sorted =

        [...stocks].sort(

            (a,b)=>

            b.price - a.price
        );

    displayStocks(sorted);
}

/* CHART */

function createChart(){

    const ctx =

        document
        .getElementById(
            "stockChart"
        );

    new Chart(ctx, {

        type:"line",

        data:{

            labels:[

                "9AM",
                "10AM",
                "11AM",
                "12PM",
                "1PM",
                "2PM",
                "3PM",
                "4PM"
            ],

            datasets:[

    {

        label:"AAPL",

        data:[
            180,
            190,
            185,
            200,
            210,
            205,
            220,
            215
        ],

        borderColor:"#00ff88",

        backgroundColor:
            "rgba(0,255,136,0.1)",

        fill:true,

        tension:0.5,

        borderWidth:4
    },

    {

        label:"TSLA",

        data:[
            150,
            160,
            170,
            165,
            180,
            175,
            190,
            200
        ],

        borderColor:"#00c6ff",

        backgroundColor:
            "rgba(0,198,255,0.1)",

        fill:true,

        tension:0.5,

        borderWidth:4
    },

    {

        label:"AMZN",

        data:[
            170,
            175,
            172,
            180,
            185,
            182,
            190,
            188
        ],

        borderColor:"#ff9f43",

        backgroundColor:
            "rgba(255,159,67,0.1)",

        fill:true,

        tension:0.5,

        borderWidth:4
    },

    {

        label:"GOOGL",

        data:[
            160,
            165,
            170,
            175,
            180,
            178,
            185,
            190
        ],

        borderColor:"#a29bfe",

        backgroundColor:
            "rgba(162,155,254,0.1)",

        fill:true,

        tension:0.5,

        borderWidth:4
    },

    {

        label:"MSFT",

        data:[
            350,
            360,
            370,
            380,
            390,
            400,
            410,
            420
        ],

        borderColor:"#ff4d6d",

        backgroundColor:
            "rgba(255,77,109,0.1)",

        fill:true,

        tension:0.5,

        borderWidth:4
    }
]
        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    labels:{
                        color:"white"
                    }
                }
            },

            scales:{

                x:{

                    ticks:{
                        color:"#9fb3c8"
                    }
                },

                y:{

                    ticks:{
                        color:"#9fb3c8"
                    }
                }
            }
        }
    });
}

/* LOAD */

fetchStocks();