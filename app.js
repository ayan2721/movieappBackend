const express = require('express');
const app = express();
const cors = require('cors');
let movies = [{
        id: 1,
        name: "dhurandar",
        temp: "https://cdn.123telugu.com/content/wp-content/uploads/2025/11/Dhurandhar-1.webp",
        year: 2025
    },
    {
        id: 2,
        name: "Tere Naam",
        temp: "https://pbs.twimg.com/media/ExKsDlvVEAEvXsh.jpg",
        year: 2010
    },
    {
        id: 3,
        name: "Ms Dhoni",
        temp: "https://tse2.mm.bing.net/th/id/OIP.DzS20SnjFiI1phfaz1-OlgHaEK?pid=Api&h=220&P=0",
        year: 2015
    },
    {
        id: 4,
        name: "Vikings",
        temp: "https://tse1.mm.bing.net/th/id/OIP.9EYaNoc6xY1TgicEN61CrwHaEK?pid=Api&h=220&P=0",
        year: 2012
    },
    {
        id: 5,
        name: "money heist",
        temp: "https://tse1.mm.bing.net/th/id/OIP.IP0fCypZtfhZv3FYhJSbMgHaHa?pid=Api&h=220&P=0",
        year: 2018
    },
    {
        id: 6,
        name: "War of Thrones",
        temp: "https://tse4.mm.bing.net/th/id/OIP.H9s3qxQPIeZONINtnAFcRgHaEK?pid=Api&h=220&P=0",
        year: 2017
    },

    // New movies
    {
        id: 7,
        name: "Inception",
        temp: "https://m.media-amazon.com/images/I/51s+7x6bXDL._AC_.jpg",
        year: 2010
    },
    {
        id: 8,
        name: "Interstellar",
        temp: "https://m.media-amazon.com/images/I/71n58c8G4ZL._AC_SL1188_.jpg",
        year: 2014
    },
    {
        id: 9,
        name: "Avengers: Endgame",
        temp: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg",
        year: 2019
    },
    {
        id: 10,
        name: "The Dark Knight",
        temp: "https://m.media-amazon.com/images/I/51EbJjlLgDL._AC_.jpg",
        year: 2008
    },
    {
        id: 11,
        name: "Joker",
        temp: "https://m.media-amazon.com/images/I/71nDPyQeA5L._AC_SL1024_.jpg",
        year: 2019
    },
    {
        id: 12,
        name: "Bahubali",
        temp: "https://m.media-amazon.com/images/I/81b3E1r9R3L._AC_SL1500_.jpg",
        year: 2015
    },
    {
        id: 13,
        name: "KGF Chapter 1",
        temp: "https://m.media-amazon.com/images/I/81N7FmJhbhL._AC_SL1500_.jpg",
        year: 2018
    },
    {
        id: 14,
        name: "Pushpa",
        temp: "https://m.media-amazon.com/images/I/81g5Y7h5tKL._AC_SL1500_.jpg",
        year: 2021
    },
    {
        id: 15,
        name: "RRR",
        temp: "https://m.media-amazon.com/images/I/91Zp+z+Z6GL._AC_SL1500_.jpg",
        year: 2022
    },
    {
        id: 16,
        name: "Spider-Man: No Way Home",
        temp: "https://m.media-amazon.com/images/I/81VStYnDGrL._AC_SL1500_.jpg",
        year: 2021
    }
];
let cinema = [{
        id: 1,
        name: "PVR Cinemas",
        address: "MG Road, Bangalore",
        date: "2026-02-10",
        timing: "10:00 AM",
        price: { tier1: 300, tier2: 220, tier3: 150 }
    },
    {
        id: 2,
        name: "INOX Mall",
        address: "City Centre, Kolkata",
        date: "2026-02-10",
        timing: "1:30 PM",
        price: { tier1: 280, tier2: 200, tier3: 130 }
    },
    {
        id: 3,
        name: "Cinepolis",
        address: "Gachibowli, Hyderabad",
        date: "2026-02-11",
        timing: "4:00 PM",
        price: { tier1: 320, tier2: 240, tier3: 160 }
    },
    {
        id: 4,
        name: "PVR Select Citywalk",
        address: "Saket, Delhi",
        date: "2026-02-11",
        timing: "6:30 PM",
        price: { tier1: 350, tier2: 260, tier3: 180 }
    },
    {
        id: 5,
        name: "INOX Phoenix",
        address: "Lower Parel, Mumbai",
        date: "2026-02-12",
        timing: "9:00 PM",
        price: { tier1: 400, tier2: 300, tier3: 200 }
    },
    {
        id: 6,
        name: "Carnival Cinemas",
        address: "Banjara Hills, Hyderabad",
        date: "2026-02-12",
        timing: "11:30 AM",
        price: { tier1: 250, tier2: 180, tier3: 120 }
    },
    {
        id: 7,
        name: "Miraj Cinemas",
        address: "Vaishali Nagar, Jaipur",
        date: "2026-02-13",
        timing: "2:00 PM",
        price: { tier1: 220, tier2: 160, tier3: 100 }
    },
    {
        id: 8,
        name: "Wave Cinemas",
        address: "Noida Sector 18",
        date: "2026-02-13",
        timing: "5:15 PM",
        price: { tier1: 300, tier2: 220, tier3: 140 }
    },
    {
        id: 9,
        name: "SRS Cinemas",
        address: "Faridabad, Haryana",
        date: "2026-02-14",
        timing: "7:45 PM",
        price: { tier1: 260, tier2: 190, tier3: 120 }
    },
    {
        id: 10,
        name: "Rajhans Cinemas",
        address: "Surat, Gujarat",
        date: "2026-02-14",
        timing: "10:15 PM",
        price: { tier1: 240, tier2: 180, tier3: 110 }
    },
    {
        id: 11,
        name: "Mukta A2 Cinemas",
        address: "Andheri West, Mumbai",
        date: "2026-02-15",
        timing: "12:30 PM",
        price: { tier1: 280, tier2: 210, tier3: 140 }
    },
    {
        id: 12,
        name: "Prasads Multiplex",
        address: "Necklace Road, Hyderabad",
        date: "2026-02-15",
        timing: "3:00 PM",
        price: { tier1: 320, tier2: 240, tier3: 160 }
    },
    {
        id: 13,
        name: "SPI Sathyam Cinemas",
        address: "Royapettah, Chennai",
        date: "2026-02-16",
        timing: "6:00 PM",
        price: { tier1: 300, tier2: 220, tier3: 150 }
    },
    {
        id: 14,
        name: "Fun Cinemas",
        address: "Ludhiana, Punjab",
        date: "2026-02-16",
        timing: "8:30 PM",
        price: { tier1: 230, tier2: 170, tier3: 110 }
    },
    {
        id: 15,
        name: "Gold Cinema",
        address: "Indore, Madhya Pradesh",
        date: "2026-02-17",
        timing: "1:00 PM",
        price: { tier1: 210, tier2: 150, tier3: 90 }
    }
];

app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
    res.json(movies);
})
app.get('/book', (req, res) => {
    res.json(cinema);
})
app.listen(3000);