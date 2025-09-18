import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  uuid,
  pgEnum,
  check
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Authentication provider enum
export const authProviderEnum = pgEnum("auth_provider", ["replit", "google", "email", "phone"]);

// Session storage table.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  phone: varchar("phone", { length: 20 }).unique(), // E.164 format
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  passwordHash: varchar("password_hash"), // for email/password auth
  authProvider: varchar("auth_provider").notNull().default("replit"),
  googleId: varchar("google_id").unique(), // for Google OAuth
  replitId: varchar("replit_id").unique(), // for Replit OAuth
  phoneVerified: boolean("phone_verified").default(false),
  emailVerified: boolean("email_verified").default(false),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  // Database constraints to ensure data integrity per auth provider
  check("user_auth_integrity", sql`
    (auth_provider = 'email' AND email IS NOT NULL AND password_hash IS NOT NULL) OR
    (auth_provider = 'google' AND google_id IS NOT NULL AND email IS NOT NULL) OR
    (auth_provider = 'replit' AND replit_id IS NOT NULL) OR
    (auth_provider = 'phone' AND phone IS NOT NULL)
  `)
]);

// Services
export const services = pgTable("services", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  startingPrice: decimal("starting_price", { precision: 10, scale: 2 }).notNull(),
  rating: decimal("rating", { precision: 3, scale: 2 }),
  imageUrl: varchar("image_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Professionals
export const professionals = pgTable("professionals", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  serviceId: uuid("service_id").references(() => services.id),
  speciality: varchar("speciality", { length: 200 }),
  experience: integer("experience"),
  rating: decimal("rating", { precision: 3, scale: 2 }),
  profileImageUrl: varchar("profile_image_url"),
  description: text("description"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Cuisines
export const cuisines = pgTable("cuisines", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  imageUrl: varchar("image_url"),
  isActive: boolean("is_active").default(true),
});

// Dishes
export const dishes = pgTable("dishes", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 200 }).notNull(),
  cuisineId: uuid("cuisine_id").references(() => cuisines.id),
  isVeg: boolean("is_veg").notNull(),
  isRecommended: boolean("is_recommended").default(false),
  isFried: boolean("is_fried").default(false),
  description: text("description"),
  ingredients: text("ingredients").array(),
  allergens: text("allergens").array(),
  isActive: boolean("is_active").default(true),
});

// Occasions
export const occasions = pgTable("occasions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  imageUrl: varchar("image_url"),
  category: varchar("category", { length: 50 }), // upcoming, special, wedding
  date: timestamp("date"),
  isActive: boolean("is_active").default(true),
});

// Bookings
export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  serviceId: uuid("service_id").references(() => services.id),
  professionalId: uuid("professional_id").references(() => professionals.id),
  occasionId: uuid("occasion_id").references(() => occasions.id),
  guestCount: integer("guest_count"),
  eventDate: timestamp("event_date").notNull(),
  eventTime: varchar("event_time"),
  address: text("address").notNull(),
  selectedDishes: jsonb("selected_dishes"), // Array of dish IDs
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }),
  status: varchar("status", { length: 50 }).default("pending"), // pending, confirmed, completed, cancelled
  specialRequests: text("special_requests"),
  stripePaymentIntentId: varchar("stripe_payment_intent_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Cities
export const cities = pgTable("cities", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  state: varchar("state", { length: 100 }),
  imageUrl: varchar("image_url"),
  isActive: boolean("is_active").default(true),
});

// Relations
export const servicesRelations = relations(services, ({ many }) => ({
  professionals: many(professionals),
  bookings: many(bookings),
}));

export const professionalsRelations = relations(professionals, ({ one, many }) => ({
  service: one(services, {
    fields: [professionals.serviceId],
    references: [services.id],
  }),
  bookings: many(bookings),
}));

export const cuisinesRelations = relations(cuisines, ({ many }) => ({
  dishes: many(dishes),
}));

export const dishesRelations = relations(dishes, ({ one }) => ({
  cuisine: one(cuisines, {
    fields: [dishes.cuisineId],
    references: [cuisines.id],
  }),
}));

export const occasionsRelations = relations(occasions, ({ many }) => ({
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, {
    fields: [bookings.userId],
    references: [users.id],
  }),
  service: one(services, {
    fields: [bookings.serviceId],
    references: [services.id],
  }),
  professional: one(professionals, {
    fields: [bookings.professionalId],
    references: [professionals.id],
  }),
  occasion: one(occasions, {
    fields: [bookings.occasionId],
    references: [occasions.id],
  }),
}));

// Export types and schemas
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type Service = typeof services.$inferSelect;
export type InsertService = typeof services.$inferInsert;

export type Professional = typeof professionals.$inferSelect;
export type InsertProfessional = typeof professionals.$inferInsert;

export type Cuisine = typeof cuisines.$inferSelect;
export type InsertCuisine = typeof cuisines.$inferInsert;

export type Dish = typeof dishes.$inferSelect;
export type InsertDish = typeof dishes.$inferInsert;

export type Occasion = typeof occasions.$inferSelect;
export type InsertOccasion = typeof occasions.$inferInsert;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;

export type City = typeof cities.$inferSelect;
export type InsertCity = typeof cities.$inferInsert;

// Insert schemas for validation
export const baseUserSchema = createInsertSchema(users).omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// Phone number regex for E.164 format
const phoneRegex = /^\+[1-9]\d{1,14}$/;

// Discriminated union for authentication providers
export const insertUserSchema = z.discriminatedUnion("authProvider", [
  // Email/password authentication
  z.object({
    authProvider: z.literal("email"),
    email: z.string().email("Invalid email format"),
    passwordHash: z.string().min(1, "Password hash is required"),
    firstName: z.string().optional().nullable(),
    lastName: z.string().optional().nullable(),
    profileImageUrl: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    googleId: z.string().optional().nullable(),
    replitId: z.string().optional().nullable(),
    phoneVerified: z.boolean().optional(),
    emailVerified: z.boolean().optional(),
    stripeCustomerId: z.string().optional().nullable(),
    stripeSubscriptionId: z.string().optional().nullable(),
  }),
  // Google OAuth authentication
  z.object({
    authProvider: z.literal("google"),
    googleId: z.string().min(1, "Google ID is required"),
    email: z.string().email("Invalid email format"),
    firstName: z.string().optional().nullable(),
    lastName: z.string().optional().nullable(),
    profileImageUrl: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    passwordHash: z.string().optional().nullable(),
    replitId: z.string().optional().nullable(),
    phoneVerified: z.boolean().optional(),
    emailVerified: z.boolean().optional(),
    stripeCustomerId: z.string().optional().nullable(),
    stripeSubscriptionId: z.string().optional().nullable(),
  }),
  // Phone authentication
  z.object({
    authProvider: z.literal("phone"),
    phone: z.string().regex(phoneRegex, "Invalid phone number format (E.164 required)"),
    firstName: z.string().optional().nullable(),
    lastName: z.string().optional().nullable(),
    profileImageUrl: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    passwordHash: z.string().optional().nullable(),
    googleId: z.string().optional().nullable(),
    replitId: z.string().optional().nullable(),
    phoneVerified: z.boolean().optional(),
    emailVerified: z.boolean().optional(),
    stripeCustomerId: z.string().optional().nullable(),
    stripeSubscriptionId: z.string().optional().nullable(),
  }),
  // Replit OAuth authentication  
  z.object({
    authProvider: z.literal("replit"),
    replitId: z.string().min(1, "Replit ID is required"),
    email: z.string().email("Invalid email format").optional().nullable(),
    firstName: z.string().optional().nullable(),
    lastName: z.string().optional().nullable(),
    profileImageUrl: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    passwordHash: z.string().optional().nullable(),
    googleId: z.string().optional().nullable(),
    phoneVerified: z.boolean().optional(),
    emailVerified: z.boolean().optional(),
    stripeCustomerId: z.string().optional().nullable(),
    stripeSubscriptionId: z.string().optional().nullable(),
  }),
]);
export const insertServiceSchema = createInsertSchema(services);
export const insertProfessionalSchema = createInsertSchema(professionals);
export const insertCuisineSchema = createInsertSchema(cuisines);
export const insertDishSchema = createInsertSchema(dishes);
export const insertOccasionSchema = createInsertSchema(occasions);
export const insertBookingSchema = createInsertSchema(bookings);
export const insertCitySchema = createInsertSchema(cities);
