import {
  pgTable,
  text,
  varchar,
  timestamp,
  uuid,
  date,
  integer,
  boolean,
} from "drizzle-orm/pg-core";
import { v7 as uuidv7 } from "uuid";

export const settings = pgTable("settings", {
  key: varchar("key", { length: 255 }).primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const explorations = pgTable("explorations", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  reference_url: text("reference_url").notNull(),
  display_order: integer("display_order")
    .generatedByDefaultAsIdentity()
    .notNull()
    .unique(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const experiences = pgTable("experiences", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  company_name: varchar("company_name", { length: 255 }).notNull(),
  company_abbreviation: varchar("company_abbreviation", {
    length: 255,
  }).notNull(),
  role_name: varchar("role_name", { length: 255 }).notNull(),
  start_date: date("start_date", { mode: "string" }).notNull(),
  end_date: date("end_date", { mode: "string" }),
  work_summary: text("work_summary"),
  display_order: integer("display_order")
    .generatedByDefaultAsIdentity()
    .notNull()
    .unique(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  name: varchar("name", { length: 255 }).notNull(),
  domain: text("domain").notNull(),
  overview: text("overview").notNull(),
  thumbnail_url: text("thumbnail_url").notNull(),
  case_studies_url: text("case_studies_url"),
  deployment_url: text("deployment_url"),
  source_code_url: text("source_code_url"),
  display_order: integer("display_order")
    .generatedByDefaultAsIdentity()
    .notNull()
    .unique(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const navbar = pgTable("navbar", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  text: varchar("text", { length: 255 }).notNull(),
  url: text("url"),
  isDisabled: boolean("is_disabled").notNull().default(false),
  display_order: integer("display_order")
    .generatedByDefaultAsIdentity()
    .notNull()
    .unique(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const externalSites = pgTable("external_sites", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  captionText: varchar("caption_text", { length: 255 }).notNull(),
  previewText: varchar("preview_text", { length: 255 }).notNull(),
  url: text("url").notNull(),
  display_order: integer("display_order")
    .generatedByDefaultAsIdentity()
    .notNull()
    .unique(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
