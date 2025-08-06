import express from 'express';
import type { Request, Response } from 'express';

const router = express.Router();

// Interface definitions for our hypermedia API
interface LocationData {
  type: 'location';
  location: string;
  urls: {
    selfUrl: string;
    menuUrl: string;
  };
}

interface MenuItem {
  name: string;
  description: string;
  price: number;
}

interface MenuData {
  type: 'menu';
  items: MenuItem[];
  urls: {
    selfUrl: string;
    locationUrl: string;
  };
}

// Static data for locations
const locations = ['Waterloo', 'Toronto', 'Winnipeg', 'Vancouver'];

// Static menu data for each location
const menus: { [key: string]: MenuItem[] } = {
  waterloo: [
    {
      name: 'Waterloo Special Hamburger',
      description: 'Our Waterloo special hamburger, served with fries.',
      price: 19.99
    },
    {
      name: 'Tech Hub Poutine',
      description: 'Fresh cut fries topped with cheese curds and gravy, a local favorite.',
      price: 14.99
    },
    {
      name: 'Student Special Pizza',
      description: 'Large pizza perfect for sharing, loaded with pepperoni and cheese.',
      price: 22.99
    },
    {
      name: 'Campus Coffee Shake',
      description: 'Rich coffee milkshake to keep you energized for studying.',
      price: 7.99
    }
  ],
  toronto: [
    {
      name: 'CN Tower Sandwich',
      description: 'Towering deli sandwich with premium meats and fresh vegetables.',
      price: 18.99
    },
    {
      name: 'Harbourfront Fish & Chips',
      description: 'Fresh Atlantic cod with hand-cut fries, served with coleslaw.',
      price: 24.99
    },
    {
      name: 'Distillery District Pasta',
      description: 'Artisanal pasta with locally sourced ingredients and house-made sauce.',
      price: 21.99
    },
    {
      name: 'Toronto Maple Pancakes',
      description: 'Stack of fluffy pancakes drizzled with genuine Canadian maple syrup.',
      price: 16.99
    }
  ],
  winnipeg: [
    {
      name: 'Prairie Bison Burger',
      description: 'Locally sourced bison patty with caramelized onions and mushrooms.',
      price: 26.99
    },
    {
      name: 'Red River Salmon',
      description: 'Grilled salmon fillet with wild rice pilaf and seasonal vegetables.',
      price: 28.99
    },
    {
      name: 'Winnipeg Pierogi Platter',
      description: 'Traditional potato and cheese pierogi served with sour cream.',
      price: 17.99
    },
    {
      name: 'Manitoba Honey Cake',
      description: 'Moist cake made with local honey, served with vanilla ice cream.',
      price: 9.99
    }
  ],
  vancouver: [
    {
      name: 'Pacific Coast Sushi Bowl',
      description: 'Fresh sushi-grade salmon and tuna over seasoned rice with avocado.',
      price: 23.99
    },
    {
      name: 'Mountain View Ramen',
      description: 'Rich tonkotsu broth with house-made noodles and tender pork belly.',
      price: 19.99
    },
    {
      name: 'Granville Island Clam Chowder',
      description: 'Creamy chowder loaded with fresh clams and local vegetables.',
      price: 15.99
    },
    {
      name: 'Stanley Park Salad',
      description: 'Mixed greens with seasonal fruits, nuts, and balsamic vinaigrette.',
      price: 13.99
    }
  ]
};

// GET /api/locations - Return list of all locations
router.get('/locations', (req: Request, res: Response) => {
  const locationData: LocationData[] = locations.map(location => ({
    type: 'location',
    location: location,
    urls: {
      selfUrl: `/api/location/${location.toLowerCase()}`,
      menuUrl: `/api/location/${location.toLowerCase()}/menu`
    }
  }));

  res.json(locationData);
});

// GET /api/location/:location/menu - Return menu for specific location
router.get('/location/:location/menu', (req: Request, res: Response) => {
  const locationParam = req.params.location.toLowerCase();
  
  // Check if location exists
  if (!menus[locationParam]) {
    return res.status(404).json({ 
      error: 'Location not found',
      availableLocations: locations.map(loc => loc.toLowerCase())
    });
  }

  const menuData: MenuData = {
    type: 'menu',
    items: menus[locationParam],
    urls: {
      selfUrl: `/api/location/${locationParam}/menu`,
      locationUrl: `/api/location/${locationParam}`
    }
  };

  res.json(menuData);
});

// GET /api/location/:location - Return specific location info
router.get('/location/:location', (req: Request, res: Response) => {
  const locationParam = req.params.location.toLowerCase();
  const location = locations.find(loc => loc.toLowerCase() === locationParam);
  
  if (!location) {
    return res.status(404).json({ 
      error: 'Location not found',
      availableLocations: locations.map(loc => loc.toLowerCase())
    });
  }

  const locationData: LocationData = {
    type: 'location',
    location: location,
    urls: {
      selfUrl: `/api/location/${locationParam}`,
      menuUrl: `/api/location/${locationParam}/menu`
    }
  };

  res.json(locationData);
});

export { router as locationsRouter };
