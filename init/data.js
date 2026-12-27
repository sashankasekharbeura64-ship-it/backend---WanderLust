const sampleListings = [
    {
        title: "Cozy Beachfront Cottage",
        description: "Escape to this charming beachfront cottage for a relaxing getaway.",
        image: "https://images.unsplash.com/photo-1520220494860-6f6b6e0e4f4b",
        price: 1500,
        location: "Malibu",
        country: "United States"
    },
    {
        title: "Modern City Apartment",
        description: "Enjoy a stylish apartment located in the heart of the city.",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        price: 2200,
        location: "New York",
        country: "United States"
    },
    {
        title: "Luxury Mountain Cabin",
        description: "A peaceful cabin surrounded by beautiful mountains and nature.",
        image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c",
        price: 1800,
        location: "Aspen",
        country: "United States"
    },
    {
        title: "Beautiful Lake House",
        description: "Relax beside the lake in this beautiful and comfortable house.",
        image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2",
        price: 2500,
        location: "Lake Tahoe",
        country: "United States"
    },
    {
        title: "Beach Villa",
        description: "Enjoy stunning ocean views from this luxurious beach villa.",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
        price: 3500,
        location: "Miami",
        country: "United States"
    },
    {
        title: "Cozy Wooden House",
        description: "A warm and cozy wooden house perfect for a family vacation.",
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8",
        price: 1200,
        location: "Denver",
        country: "United States"
    },
    {
        title: "Luxury Penthouse",
        description: "Experience luxury living with amazing city views.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
        price: 5000,
        location: "Los Angeles",
        country: "United States"
    },
    {
        title: "Forest Retreat",
        description: "Spend a peaceful weekend surrounded by green forests.",
        image: "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e",
        price: 1600,
        location: "Portland",
        country: "United States"
    },
    {
        title: "Modern Villa",
        description: "A modern villa with a private pool and beautiful interiors.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
        price: 4000,
        location: "Beverly Hills",
        country: "United States"
    },
    {
        title: "Seaside Apartment",
        description: "Wake up to beautiful ocean views in this seaside apartment.",
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
        price: 2100,
        location: "San Diego",
        country: "United States"
    },
    {
        title: "Countryside Cottage",
        description: "A quiet cottage surrounded by beautiful countryside.",
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
        price: 1100,
        location: "Nashville",
        country: "United States"
    },
    {
        title: "Downtown Loft",
        description: "Stay in a stylish loft close to restaurants and entertainment.",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        price: 1900,
        location: "Chicago",
        country: "United States"
    },
    {
        title: "Tropical Beach House",
        description: "Enjoy a tropical vacation in this beautiful beach house.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
        price: 2800,
        location: "Honolulu",
        country: "United States"
    },
    {
        title: "Elegant Family Home",
        description: "A spacious and comfortable home perfect for families.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        price: 2300,
        location: "Austin",
        country: "United States"
    },
    {
        title: "Mountain View House",
        description: "Enjoy breathtaking mountain views from this peaceful home.",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
        price: 2700,
        location: "Denver",
        country: "United States"
    },
    {
        title: "Riverside Cabin",
        description: "Relax beside the river in this charming wooden cabin.",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
        price: 1400,
        location: "Montana",
        country: "United States"
    },
    {
        title: "Luxury City Home",
        description: "A premium home located close to the city center.",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3",
        price: 3200,
        location: "Seattle",
        country: "United States"
    },
    {
        title: "Small Beach House",
        description: "A simple and peaceful house just steps away from the beach.",
        image: "https://images.unsplash.com/photo-1494526585095-c41746248156",
        price: 1300,
        location: "Santa Monica",
        country: "United States"
    },
    {
        title: "Forest Villa",
        description: "Enjoy privacy and nature in this beautiful forest villa.",
        image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154",
        price: 2900,
        location: "Seattle",
        country: "United States"
    },
    {
        title: "Modern Studio",
        description: "A compact and modern studio apartment for a comfortable stay.",
        image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36",
        price: 1000,
        location: "Boston",
        country: "United States"
    },
    {
        title: "Desert Retreat",
        description: "Experience the beauty and peace of the desert in this retreat.",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
        price: 1700,
        location: "Phoenix",
        country: "United States"
    },
    {
        title: "Oceanfront Villa",
        description: "A luxurious villa with direct access to the ocean.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
        price: 4500,
        location: "Miami",
        country: "United States"
    },
    {
        title: "Rustic Farmhouse",
        description: "Enjoy a relaxing stay at this beautiful rustic farmhouse.",
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
        price: 1500,
        location: "Vermont",
        country: "United States"
    },
    {
        title: "Downtown Apartment",
        description: "A comfortable apartment located in the center of the city.",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
        price: 2000,
        location: "Boston",
        country: "United States"
    },
    {
        title: "Lakefront Villa",
        description: "Relax in this luxurious villa overlooking a peaceful lake.",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
        price: 3600,
        location: "Orlando",
        country: "United States"
    },
    {
        title: "Coastal Cottage",
        description: "A cozy cottage with beautiful coastal views.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        price: 1550,
        location: "Maine",
        country: "United States"
    },
    {
        title: "Luxury Beach Resort",
        description: "Enjoy a luxurious stay with a private beach and pool.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        price: 4800,
        location: "Hawaii",
        country: "United States"
    },
    {
        title: "Hilltop House",
        description: "A beautiful home located on a peaceful hilltop.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
        price: 2400,
        location: "San Francisco",
        country: "United States"
    },
    {
        title: "Garden Cottage",
        description: "A charming cottage surrounded by a beautiful garden.",
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c",
        price: 1250,
        location: "Charleston",
        country: "United States"
    },
    {
        title: "Modern Lake House",
        description: "A stylish lake house with amazing views and modern facilities.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
        price: 3100,
        location: "Michigan",
        country: "United States"
    },
    {
        title: "Snowy Mountain Cabin",
        description: "Stay warm and cozy in this cabin surrounded by snowy mountains.",
        image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c",
        price: 1900,
        location: "Aspen",
        country: "United States"
    },
    {
        title: "Urban Luxury Home",
        description: "A luxurious modern home in a vibrant urban neighborhood.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
        price: 3300,
        location: "New York",
        country: "United States"
    },
    {
        title: "Peaceful Island House",
        description: "Enjoy a relaxing vacation in this peaceful island house.",
        image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2",
        price: 2700,
        location: "Key West",
        country: "United States"
    },
    {
        title: "Luxury Countryside Villa",
        description: "A spacious villa surrounded by beautiful countryside.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
        price: 3800,
        location: "Napa Valley",
        country: "United States"
    },
    {
        title: "Simple City Home",
        description: "A comfortable home with easy access to the city.",
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
        price: 1800,
        location: "Dallas",
        country: "United States"
    },
    {
        title: "Beautiful Forest Cabin",
        description: "A peaceful cabin perfect for escaping the busy city life.",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
        price: 1450,
        location: "Oregon",
        country: "United States"
    },
    {
        title: "Ocean View Apartment",
        description: "A modern apartment offering stunning ocean views.",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        price: 2250,
        location: "Los Angeles",
        country: "United States"
    },
    {
        title: "Luxury Hillside Villa",
        description: "Enjoy luxury and privacy in this beautiful hillside villa.",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3",
        price: 4200,
        location: "San Diego",
        country: "United States"
    },
    {
        title: "Cozy Winter Cottage",
        description: "A warm cottage perfect for a peaceful winter vacation.",
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8",
        price: 1350,
        location: "Colorado",
        country: "United States"
    },
    {
        title: "Premium Beach House",
        description: "Enjoy premium facilities and beautiful views beside the ocean.",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
        price: 3900,
        location: "Malibu",
        country: "United States"
    }
];

module.exports = { data: sampleListings };