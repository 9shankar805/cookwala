import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertBookingSchema } from "@shared/schema";

// Initialize Stripe only if the secret key is available
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-08-27.basil",
  });
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware - skip in development
  if (process.env.NODE_ENV !== 'development') {
    await setupAuth(app);
  }

  // Mock auth middleware for development
  const devAuth = (req: any, res: any, next: any) => {
    if (process.env.NODE_ENV === 'development') {
      req.user = { claims: { sub: 'dev-user-123' } };
    }
    next();
  };

  // Auth routes
  app.get('/api/auth/user', process.env.NODE_ENV === 'development' ? devAuth : isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Service routes
  app.get('/api/services', async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services);
    } catch (error) {
      console.error("Error fetching services:", error);
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  app.get('/api/services/:id', async (req, res) => {
    try {
      const service = await storage.getServiceById(req.params.id);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      console.error("Error fetching service:", error);
      res.status(500).json({ message: "Failed to fetch service" });
    }
  });

  // Professional routes
  app.get('/api/professionals', async (req, res) => {
    try {
      const { serviceId } = req.query;
      const professionals = await storage.getProfessionals(serviceId as string);
      res.json(professionals);
    } catch (error) {
      console.error("Error fetching professionals:", error);
      res.status(500).json({ message: "Failed to fetch professionals" });
    }
  });

  app.get('/api/professionals/top-rated', async (req, res) => {
    try {
      const { limit } = req.query;
      const professionals = await storage.getTopRatedProfessionals(limit ? parseInt(limit as string) : 10);
      res.json(professionals);
    } catch (error) {
      console.error("Error fetching top-rated professionals:", error);
      res.status(500).json({ message: "Failed to fetch top-rated professionals" });
    }
  });

  app.get('/api/professionals/:id', async (req, res) => {
    try {
      const professional = await storage.getProfessionalById(req.params.id);
      if (!professional) {
        return res.status(404).json({ message: "Professional not found" });
      }
      res.json(professional);
    } catch (error) {
      console.error("Error fetching professional:", error);
      res.status(500).json({ message: "Failed to fetch professional" });
    }
  });

  // Cuisine routes
  app.get('/api/cuisines', async (req, res) => {
    try {
      const cuisines = await storage.getCuisines();
      res.json(cuisines);
    } catch (error) {
      console.error("Error fetching cuisines:", error);
      res.status(500).json({ message: "Failed to fetch cuisines" });
    }
  });

  app.get('/api/cuisines/:id', async (req, res) => {
    try {
      const cuisine = await storage.getCuisineById(req.params.id);
      if (!cuisine) {
        return res.status(404).json({ message: "Cuisine not found" });
      }
      res.json(cuisine);
    } catch (error) {
      console.error("Error fetching cuisine:", error);
      res.status(500).json({ message: "Failed to fetch cuisine" });
    }
  });

  // Dish routes
  app.get('/api/dishes', async (req, res) => {
    try {
      const { cuisineId, isVeg, isRecommended, search } = req.query;
      const filters: any = {};
      
      if (cuisineId) filters.cuisineId = cuisineId as string;
      if (isVeg !== undefined) filters.isVeg = isVeg === 'true';
      if (isRecommended !== undefined) filters.isRecommended = isRecommended === 'true';
      if (search) filters.search = search as string;
      
      const dishes = await storage.getDishes(filters);
      res.json(dishes);
    } catch (error) {
      console.error("Error fetching dishes:", error);
      res.status(500).json({ message: "Failed to fetch dishes" });
    }
  });

  app.get('/api/dishes/:id', async (req, res) => {
    try {
      const dish = await storage.getDishById(req.params.id);
      if (!dish) {
        return res.status(404).json({ message: "Dish not found" });
      }
      res.json(dish);
    } catch (error) {
      console.error("Error fetching dish:", error);
      res.status(500).json({ message: "Failed to fetch dish" });
    }
  });

  app.get('/api/cuisines/:id/dishes', async (req, res) => {
    try {
      const dishes = await storage.getDishesByCuisine(req.params.id);
      res.json(dishes);
    } catch (error) {
      console.error("Error fetching dishes by cuisine:", error);
      res.status(500).json({ message: "Failed to fetch dishes by cuisine" });
    }
  });

  // Occasion routes
  app.get('/api/occasions', async (req, res) => {
    try {
      const { category } = req.query;
      const occasions = await storage.getOccasions(category as string);
      res.json(occasions);
    } catch (error) {
      console.error("Error fetching occasions:", error);
      res.status(500).json({ message: "Failed to fetch occasions" });
    }
  });

  app.get('/api/occasions/upcoming', async (req, res) => {
    try {
      const occasions = await storage.getUpcomingOccasions();
      res.json(occasions);
    } catch (error) {
      console.error("Error fetching upcoming occasions:", error);
      res.status(500).json({ message: "Failed to fetch upcoming occasions" });
    }
  });

  app.get('/api/occasions/:id', async (req, res) => {
    try {
      const occasion = await storage.getOccasionById(req.params.id);
      if (!occasion) {
        return res.status(404).json({ message: "Occasion not found" });
      }
      res.json(occasion);
    } catch (error) {
      console.error("Error fetching occasion:", error);
      res.status(500).json({ message: "Failed to fetch occasion" });
    }
  });

  // Booking routes
  app.get('/api/bookings', process.env.NODE_ENV === 'development' ? devAuth : isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookings = await storage.getBookings(userId);
      res.json(bookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  app.get('/api/bookings/:id', process.env.NODE_ENV === 'development' ? devAuth : isAuthenticated, async (req: any, res) => {
    try {
      const booking = await storage.getBookingById(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      
      // Ensure user can only access their own bookings
      const userId = req.user.claims.sub;
      if (booking.userId !== userId) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      res.json(booking);
    } catch (error) {
      console.error("Error fetching booking:", error);
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  app.post('/api/bookings', process.env.NODE_ENV === 'development' ? devAuth : isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookingData = { ...req.body, userId };
      
      // Validate booking data
      const validatedData = insertBookingSchema.parse(bookingData);
      const booking = await storage.createBooking(validatedData);
      
      res.status(201).json(booking);
    } catch (error) {
      console.error("Error creating booking:", error);
      res.status(500).json({ message: "Failed to create booking" });
    }
  });

  app.patch('/api/bookings/:id/status', process.env.NODE_ENV === 'development' ? devAuth : isAuthenticated, async (req: any, res) => {
    try {
      const { status } = req.body;
      const booking = await storage.updateBookingStatus(req.params.id, status);
      res.json(booking);
    } catch (error) {
      console.error("Error updating booking status:", error);
      res.status(500).json({ message: "Failed to update booking status" });
    }
  });

  // City routes
  app.get('/api/cities', async (req, res) => {
    try {
      const cities = await storage.getCities();
      res.json(cities);
    } catch (error) {
      console.error("Error fetching cities:", error);
      res.status(500).json({ message: "Failed to fetch cities" });
    }
  });

  // Stripe payment routes
  app.post("/api/create-payment-intent", process.env.NODE_ENV === 'development' ? devAuth : isAuthenticated, async (req: any, res) => {
    try {
      if (!stripe) {
        return res.status(501).json({ message: "Payment processing is not configured. Stripe keys are required." });
      }

      const { amount, bookingId } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "inr",
        metadata: { bookingId },
      });

      // Update booking with payment intent ID
      if (bookingId) {
        await storage.updateBookingPayment(bookingId, paymentIntent.id);
      }

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
