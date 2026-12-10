//code minimal de app.js de tout des application:
/*{const express = require('express');
// import cors modules
const cors = require('cors');


//Creates an Express application
// app representes the express application 
const app = express();
// app Configuration 



//Security config 
app.use(cors());
// JSON is used for sending and receiving data
app.use(express.json());
// get object data from request 
app.use(express.urlencoded({extended:true}))



// traitement logiques des requests
// math 1

// math 2

// math 3


// make app importable to other files
module.exports = app;}*/

//import express module

const express = require('express');
// import cors modules
const cors = require('cors');


//Creates an Express application
// app representes the express application 
const app = express();
// app Configuration 



//Security config 
app.use(cors());
// JSON is used for sending and receiving data
app.use(express.json());
// get object data from request 
app.use(express.urlencoded({ extended: true }))

// DB simulation
let matchesTab = [
    { id: 1, scoreOne: 0, scoreTwo: 0, teamOne: 'team A', teamTwo: 'team B' },
    { id: 1, scoreOne: 4, scoreTwo: 1, teamOne: 'team C', teamTwo: 'team D' },
    { id: 1, scoreOne: 1, scoreTwo: 3, teamOne: 'team E', teamTwo: 'team F' },
    { id: 1, scoreOne: 2, scoreTwo: 5, teamOne: 'team G', teamTwo: 'team H' },
    { id: 1, scoreOne: 3, scoreTwo: 3, teamOne: 'team I', teamTwo: 'team J' },
];


// traitement logiques des requests
// format de les traitement de requetes 
/*
app.methode_HTTP("/path",(req,res)=>{....});
 */
// business logic : All matches 
app.get("/matches", (req, res) => {
    console.log("Get All matches");
    res.json({ matches: matchesTab });
}
);

// business logic : match by id 
app.get("/matches/:id", (req, res) => {
    console.log("Get match by Id ");
    // get id value from param
    let matchId = req.params.id;
    let foundMatch;
    // search match by ID
    // boucle de recherche id 
    for (let i = 0; i < matchesTab.length; i++) {
        if (matchesTab[i].id == matchId) {
            foundMatch = matchesTab[i];
            break;
        }

    }
    /*if (foundMatch) {
        res.json({ elt:foundMatch });
        
    } else {
        res.json({ msg:"Match not found" });
        
    }
    */
    // condition d'appel ternary operator
    foundMatch ? res.json({ elt: foundMatch }) : res.json({ msg: "Match not found" });
});


// business logic : delete match by Id
app.delete("/matches/:id", (req, res) => {
    console.log("delete match by ID");
    let isDelete = false;
    // recuperer l'id 
    let matchId = req.params.id;
    for (let i = 0; i < matchesTab.length; i++) {
        if (matchesTab[i].id == matchId) {
            matchesTab.splice(i, 1);
            isDelete = true;
            break;
        }

    }
    isDelete ? res.json({ msg: "match deleted with success" }) : res.json({ msg: "match not found" });


});

// business logic : add match 
app.post("/matches", (req, res) => {
    console.log("addition match");
    // Get object from request body
    let obj = req.body;
    matchesTab.push(obj);
    res.json({ msg: "Match added with success" });
});

// business logic : update match 
app.put("/matches", (req, res) => {
    console.log("update match");
    let obj = req.body;

});


// make app importable to other files
module.exports = app;

