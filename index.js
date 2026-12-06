import express from "express";
import 'dotenv/config';
import logger from './logger.js';
import morgan from 'morgan';

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

const morganFormat = ':method :url :status :response-time ms';

app.use(morgan(morganFormat, {
    stream: {
        write: (message) => { 
            const logObject = {
                method: message.split(' ')[0],
                url: message.split(' ')[1],
                status: message.split(' ')[2],
                responseTime: message.split(' ')[3],
            };
            logger.info(JSON.stringify(logObject));
        }
    }
}))

let mushroomsData = [];
let nextId = 1;

// Add a new menu Item
app.post('/mushrooms', (req, res) => { 
    console.log("POST");
    const { name, price } = req.body;
    const newItem = { id: nextId++, name, price };
    mushroomsData.push(newItem);
    res.status(201).send(newItem);
});

// Get all the list of menu items
app.get('/mushrooms', (req, res) => {
    res.status(200).send(mushroomsData);
});

// Get the item with id
app.get("/mushrooms/:id", (req, res) => {
    const mushroom = mushroomsData.find(it => it.id === parseInt(req.params.id));
    if (!mushroom) { 
        return res.status(404).send('Page Not Found!');
    }

    res.status(200).send(mushroom);
});

// Update item
app.put('/mushrooms/:id', (req, res) => { 
    const mushroom = mushroomsData.find((it) => it.id === parseInt(req.params.id));
    if (!mushroom) {
        return res.status(404).send("Page Not Found!");
    }

    const { name, price } = req.body;
    mushroom.name = name;
    mushroom.price = price;

    res.status(200).send(mushroom);
});

// Delete mushroom
app.delete("/mushrooms/:id", (req, res) => { 
    const index = mushroomsData.findIndex(it => it.id === parseInt(req.params.id));
    if (index === -1) { 
        res.status(404).send("Mushroom Not Found!");
    }

    mushroomsData.splice(index, 1);

    res.status(200).send("Deleted successfully!");
});

app.listen(port, () => {
    console.log(`Server is running at port: ${port}...`);
});
