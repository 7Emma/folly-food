export const IMAGES = {
  burger:
    'https://images.unsplash.com/photo-1683317589897-b603b05f2f8b?auto=format&fit=crop&w=1080&q=80',
  sushi:
    'https://images.unsplash.com/photo-1764183122524-974ccfb709fd?auto=format&fit=crop&w=1080&q=80',
  pizza:
    'https://images.unsplash.com/photo-1751200884901-c1c6f43ae1d6?auto=format&fit=crop&w=1080&q=80',
  salad:
    'https://images.unsplash.com/photo-1605034298551-baacf17591d1?auto=format&fit=crop&w=1080&q=80',
  tacos:
    'https://images.unsplash.com/photo-1722875183792-bebac14859b3?auto=format&fit=crop&w=1080&q=80',
  coffee:
    'https://images.unsplash.com/photo-1583124688253-60c350bc90d7?auto=format&fit=crop&w=1080&q=80',
  wings:
    'https://images.unsplash.com/photo-1734987942068-a1a459d65d3d?auto=format&fit=crop&w=1080&q=80',
  pasta:
    'https://images.unsplash.com/photo-1627207644206-a2040d60ecad?auto=format&fit=crop&w=1080&q=80',
  rider:
    'https://images.unsplash.com/photo-1771575521163-e48b98039f28?auto=format&fit=crop&w=1080&q=80',
  grocery:
    'https://images.unsplash.com/photo-1725208961001-d6335cd7bfdc?auto=format&fit=crop&w=1080&q=80',
};

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  calories?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  cuisine: string;
  featured?: boolean;
  items: MenuItem[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  restaurantName: string;
}

export interface OrderHistoryItem {
  id: string;
  restaurantName: string;
  date: string;
  total: number;
  status: string;
  items: number;
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Burger Republic',
    image: IMAGES.burger,
    rating: 4.8,
    deliveryTime: '20-30 min',
    deliveryFee: '$1.99',
    cuisine: 'American',
    featured: true,
    items: [
      {
        id: '1-1',
        name: 'Classic Smash Burger',
        description: 'Double patty with cheddar, lettuce, tomato, and special sauce',
        price: 12.99,
        image: IMAGES.burger,
        rating: 4.9,
        calories: '650 kcal',
      },
      {
        id: '1-2',
        name: 'Crispy Chicken Wings',
        description: '8 pieces with honey sriracha glaze',
        price: 10.99,
        image: IMAGES.wings,
        rating: 4.7,
        calories: '520 kcal',
      },
      {
        id: '1-3',
        name: 'Fresh Garden Salad',
        description: 'Mixed greens, avocado, cherry tomatoes, feta',
        price: 8.99,
        image: IMAGES.salad,
        rating: 4.5,
        calories: '280 kcal',
      },
      {
        id: '1-4',
        name: 'Iced Latte',
        description: 'Cold brew espresso with oat milk',
        price: 5.49,
        image: IMAGES.coffee,
        rating: 4.6,
        calories: '120 kcal',
      },
    ],
  },
  {
    id: '2',
    name: 'Sakura Sushi Bar',
    image: IMAGES.sushi,
    rating: 4.9,
    deliveryTime: '25-35 min',
    deliveryFee: '$2.49',
    cuisine: 'Japanese',
    featured: true,
    items: [
      {
        id: '2-1',
        name: 'Dragon Roll Platter',
        description: '8 pieces with eel, avocado, cucumber, and tobiko',
        price: 16.99,
        image: IMAGES.sushi,
        rating: 4.9,
        calories: '480 kcal',
      },
      {
        id: '2-2',
        name: 'Salmon Nigiri Set',
        description: '6 pieces of premium Atlantic salmon',
        price: 14.99,
        image: IMAGES.sushi,
        rating: 4.8,
        calories: '360 kcal',
      },
      {
        id: '2-3',
        name: 'Miso Soup',
        description: 'Traditional miso with tofu and seaweed',
        price: 4.99,
        image: IMAGES.sushi,
        rating: 4.5,
        calories: '84 kcal',
      },
    ],
  },
  {
    id: '3',
    name: 'Napoli Pizza Co.',
    image: IMAGES.pizza,
    rating: 4.7,
    deliveryTime: '15-25 min',
    deliveryFee: '$0.99',
    cuisine: 'Italian',
    featured: true,
    items: [
      {
        id: '3-1',
        name: 'Margherita Pizza',
        description: 'San Marzano tomatoes, fresh mozzarella, basil',
        price: 13.99,
        image: IMAGES.pizza,
        rating: 4.8,
        calories: '720 kcal',
      },
      {
        id: '3-2',
        name: 'Carbonara Pasta',
        description: 'Spaghetti with guanciale, egg, pecorino, black pepper',
        price: 14.99,
        image: IMAGES.pasta,
        rating: 4.7,
        calories: '680 kcal',
      },
      {
        id: '3-3',
        name: 'Tiramisu',
        description: 'Classic Italian dessert with espresso and mascarpone',
        price: 7.99,
        image: IMAGES.coffee,
        rating: 4.9,
        calories: '420 kcal',
      },
    ],
  },
  {
    id: '4',
    name: 'El Rancho Tacos',
    image: IMAGES.tacos,
    rating: 4.6,
    deliveryTime: '20-30 min',
    deliveryFee: '$1.49',
    cuisine: 'Mexican',
    items: [
      {
        id: '4-1',
        name: 'Street Tacos Trio',
        description: 'Al pastor, carnitas, and barbacoa with fresh cilantro',
        price: 11.99,
        image: IMAGES.tacos,
        rating: 4.7,
        calories: '540 kcal',
      },
      {
        id: '4-2',
        name: 'Loaded Nachos',
        description: 'Tortilla chips with cheese, beans, guacamole, sour cream',
        price: 9.99,
        image: IMAGES.tacos,
        rating: 4.5,
        calories: '620 kcal',
      },
    ],
  },
];

export const orderHistory: OrderHistoryItem[] = [
  { id: 'ord-1', restaurantName: 'Burger Republic', date: 'Mar 15, 2026', total: 24.97, status: 'Delivered', items: 2 },
  { id: 'ord-2', restaurantName: 'Sakura Sushi Bar', date: 'Mar 12, 2026', total: 31.98, status: 'Delivered', items: 3 },
  { id: 'ord-3', restaurantName: 'Napoli Pizza Co.', date: 'Mar 8, 2026', total: 21.98, status: 'Delivered', items: 2 },
];
