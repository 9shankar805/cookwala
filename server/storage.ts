import {
  users, services, professionals, cuisines, dishes, occasions, bookings, cities,
  type User, type UpsertUser, type Service, type InsertService,
  type Professional, type InsertProfessional, type Cuisine, type InsertCuisine,
  type Dish, type InsertDish, type Occasion, type InsertOccasion,
  type Booking, type InsertBooking, type City, type InsertCity
} from "@shared/schema";
import { db } from "./db";
import { eq, like, and, or, desc, asc, sql, inArray } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, stripeInfo: { customerId: string; subscriptionId: string }): Promise<User>;

  // Service operations
  getServices(): Promise<Service[]>;
  getServiceById(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;

  // Professional operations
  getProfessionals(serviceId?: string): Promise<Professional[]>;
  getProfessionalById(id: string): Promise<Professional | undefined>;
  getTopRatedProfessionals(limit?: number): Promise<Professional[]>;
  createProfessional(professional: InsertProfessional): Promise<Professional>;

  // Cuisine operations
  getCuisines(): Promise<Cuisine[]>;
  getCuisineById(id: string): Promise<Cuisine | undefined>;
  createCuisine(cuisine: InsertCuisine): Promise<Cuisine>;

  // Dish operations
  getDishes(filters?: { cuisineId?: string; isVeg?: boolean; isRecommended?: boolean; search?: string }): Promise<Dish[]>;
  getDishById(id: string): Promise<Dish | undefined>;
  getDishesByCuisine(cuisineId: string): Promise<Dish[]>;
  createDish(dish: InsertDish): Promise<Dish>;

  // Occasion operations
  getOccasions(category?: string): Promise<Occasion[]>;
  getOccasionById(id: string): Promise<Occasion | undefined>;
  getUpcomingOccasions(): Promise<Occasion[]>;
  createOccasion(occasion: InsertOccasion): Promise<Occasion>;

  // Booking operations
  getBookings(userId?: string): Promise<Booking[]>;
  getBookingById(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking>;
  updateBookingPayment(id: string, paymentIntentId: string): Promise<Booking>;

  // City operations
  getCities(): Promise<City[]>;
  createCity(city: InsertCity): Promise<City>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStripeInfo(userId: string, stripeInfo: { customerId: string; subscriptionId: string }): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        stripeCustomerId: stripeInfo.customerId,
        stripeSubscriptionId: stripeInfo.subscriptionId,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Service operations
  async getServices(): Promise<Service[]> {
    return await db.select().from(services).where(eq(services.isActive, true));
  }

  async getServiceById(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async createService(service: InsertService): Promise<Service> {
    const [newService] = await db.insert(services).values(service).returning();
    return newService;
  }

  // Professional operations
  async getProfessionals(serviceId?: string): Promise<Professional[]> {
    const query = db.select().from(professionals).where(eq(professionals.isActive, true));
    
    if (serviceId) {
      return await query.where(and(
        eq(professionals.isActive, true),
        eq(professionals.serviceId, serviceId)
      ));
    }
    
    return await query;
  }

  async getProfessionalById(id: string): Promise<Professional | undefined> {
    const [professional] = await db.select().from(professionals).where(eq(professionals.id, id));
    return professional;
  }

  async getTopRatedProfessionals(limit = 10): Promise<Professional[]> {
    return await db
      .select()
      .from(professionals)
      .where(eq(professionals.isActive, true))
      .orderBy(desc(professionals.rating))
      .limit(limit);
  }

  async createProfessional(professional: InsertProfessional): Promise<Professional> {
    const [newProfessional] = await db.insert(professionals).values(professional).returning();
    return newProfessional;
  }

  // Cuisine operations
  async getCuisines(): Promise<Cuisine[]> {
    return await db.select().from(cuisines).where(eq(cuisines.isActive, true));
  }

  async getCuisineById(id: string): Promise<Cuisine | undefined> {
    const [cuisine] = await db.select().from(cuisines).where(eq(cuisines.id, id));
    return cuisine;
  }

  async createCuisine(cuisine: InsertCuisine): Promise<Cuisine> {
    const [newCuisine] = await db.insert(cuisines).values(cuisine).returning();
    return newCuisine;
  }

  // Dish operations
  async getDishes(filters?: { cuisineId?: string; isVeg?: boolean; isRecommended?: boolean; search?: string }): Promise<Dish[]> {
    let query = db.select().from(dishes).where(eq(dishes.isActive, true));
    
    const conditions = [eq(dishes.isActive, true)];
    
    if (filters?.cuisineId) {
      conditions.push(eq(dishes.cuisineId, filters.cuisineId));
    }
    
    if (filters?.isVeg !== undefined) {
      conditions.push(eq(dishes.isVeg, filters.isVeg));
    }
    
    if (filters?.isRecommended) {
      conditions.push(eq(dishes.isRecommended, true));
    }
    
    if (filters?.search) {
      conditions.push(like(dishes.name, `%${filters.search}%`));
    }
    
    return await db.select().from(dishes).where(and(...conditions));
  }

  async getDishById(id: string): Promise<Dish | undefined> {
    const [dish] = await db.select().from(dishes).where(eq(dishes.id, id));
    return dish;
  }

  async getDishesByCuisine(cuisineId: string): Promise<Dish[]> {
    return await db
      .select()
      .from(dishes)
      .where(and(eq(dishes.cuisineId, cuisineId), eq(dishes.isActive, true)));
  }

  async createDish(dish: InsertDish): Promise<Dish> {
    const [newDish] = await db.insert(dishes).values(dish).returning();
    return newDish;
  }

  // Occasion operations
  async getOccasions(category?: string): Promise<Occasion[]> {
    const conditions = [eq(occasions.isActive, true)];
    
    if (category) {
      conditions.push(eq(occasions.category, category));
    }
    
    return await db.select().from(occasions).where(and(...conditions));
  }

  async getOccasionById(id: string): Promise<Occasion | undefined> {
    const [occasion] = await db.select().from(occasions).where(eq(occasions.id, id));
    return occasion;
  }

  async getUpcomingOccasions(): Promise<Occasion[]> {
    return await db
      .select()
      .from(occasions)
      .where(and(
        eq(occasions.isActive, true),
        eq(occasions.category, "upcoming")
      ))
      .orderBy(asc(occasions.date));
  }

  async createOccasion(occasion: InsertOccasion): Promise<Occasion> {
    const [newOccasion] = await db.insert(occasions).values(occasion).returning();
    return newOccasion;
  }

  // Booking operations
  async getBookings(userId?: string): Promise<Booking[]> {
    if (userId) {
      return await db.select().from(bookings).where(eq(bookings.userId, userId));
    }
    return await db.select().from(bookings);
  }

  async getBookingById(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking> {
    const [booking] = await db
      .update(bookings)
      .set({ status, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return booking;
  }

  async updateBookingPayment(id: string, paymentIntentId: string): Promise<Booking> {
    const [booking] = await db
      .update(bookings)
      .set({ stripePaymentIntentId: paymentIntentId, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return booking;
  }

  // City operations
  async getCities(): Promise<City[]> {
    return await db.select().from(cities).where(eq(cities.isActive, true));
  }

  async createCity(city: InsertCity): Promise<City> {
    const [newCity] = await db.insert(cities).values(city).returning();
    return newCity;
  }
}

// Mock storage for development
class MockStorage implements IStorage {
  async getUser(id: string) { return { id, email: 'dev@example.com', firstName: 'Dev', lastName: 'User' } as any; }
  async upsertUser(user: UpsertUser) { return { ...user, id: user.id || 'dev-user' } as any; }
  async updateUserStripeInfo(userId: string, stripeInfo: any) { return { id: userId } as any; }
  async getServices() { return []; }
  async getServiceById(id: string) { return undefined; }
  async createService(service: InsertService) { return service as any; }
  async getProfessionals(serviceId?: string) { return []; }
  async getProfessionalById(id: string) { return undefined; }
  async getTopRatedProfessionals(limit?: number) { return []; }
  async createProfessional(professional: InsertProfessional) { return professional as any; }
  async getCuisines() { return []; }
  async getCuisineById(id: string) { return undefined; }
  async createCuisine(cuisine: InsertCuisine) { return cuisine as any; }
  async getDishes(filters?: any) { return []; }
  async getDishById(id: string) { return undefined; }
  async getDishesByCuisine(cuisineId: string) { return []; }
  async createDish(dish: InsertDish) { return dish as any; }
  async getOccasions(category?: string) { return []; }
  async getOccasionById(id: string) { return undefined; }
  async getUpcomingOccasions() { return []; }
  async createOccasion(occasion: InsertOccasion) { return occasion as any; }
  async getBookings(userId?: string) { return []; }
  async getBookingById(id: string) { return undefined; }
  async createBooking(booking: InsertBooking) { return { ...booking, id: 'mock-booking' } as any; }
  async updateBookingStatus(id: string, status: string) { return { id, status } as any; }
  async updateBookingPayment(id: string, paymentIntentId: string) { return { id, paymentIntentId } as any; }
  async getCities() { return []; }
  async createCity(city: InsertCity) { return city as any; }
}

export const storage = process.env.NODE_ENV === 'development' ? new MockStorage() : new DatabaseStorage();
