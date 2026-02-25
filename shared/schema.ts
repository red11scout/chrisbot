import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  jsonb,
  timestamp,
  integer,
  boolean,
  index,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// =========================================================================
// SCOPING SESSIONS — One per client engagement
// =========================================================================
export const scopingSessions = pgTable(
  "scoping_sessions",
  {
    id: varchar("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    ownerToken: varchar("owner_token").notNull(),
    projectName: text("project_name").notNull().default("Chris Bot Scoping"),
    clientName: text("client_name").notNull().default("Compass Datacenters"),
    status: varchar("status", { length: 20 }).notNull().default("active"),

    currentSection: integer("current_section").default(0),
    completedSections: jsonb("completed_sections")
      .$type<number[]>()
      .default([]),
    sectionProgress: jsonb("section_progress")
      .$type<Record<string, number>>()
      .default({}),

    // Section data (JSONB per section)
    cultureVision: jsonb("culture_vision"),
    avatarPersona: jsonb("avatar_persona"),
    dataSources: jsonb("data_sources"),
    userSegmentation: jsonb("user_segmentation"),
    useCases: jsonb("use_cases"),
    technicalInfra: jsonb("technical_infra"),
    contentKnowledge: jsonb("content_knowledge"),
    personalization: jsonb("personalization"),
    deployment: jsonb("deployment"),
    successMetrics: jsonb("success_metrics"),
    timelineBudget: jsonb("timeline_budget"),
    governance: jsonb("governance"),

    // Computed outputs
    scopeSummary: jsonb("scope_summary"),
    costEstimate: jsonb("cost_estimate"),
    recommendations: jsonb("recommendations"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_sessions_owner_token").on(table.ownerToken),
    index("idx_sessions_status").on(table.status),
  ],
);

// =========================================================================
// AI CONVERSATIONS — Chat history per section
// =========================================================================
export const aiConversations = pgTable(
  "ai_conversations",
  {
    id: varchar("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    sessionId: varchar("session_id").notNull(),
    section: varchar("section", { length: 40 }).notNull(),
    messages: jsonb("messages")
      .$type<
        Array<{
          role: "user" | "assistant" | "system";
          content: string;
          timestamp: string;
        }>
      >()
      .default([]),
    extractedData: jsonb("extracted_data"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("idx_conversations_session").on(table.sessionId)],
);

// =========================================================================
// QUESTION RESPONSES — Individual answers
// =========================================================================
export const questionResponses = pgTable(
  "question_responses",
  {
    id: varchar("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    sessionId: varchar("session_id").notNull(),
    section: varchar("section", { length: 40 }).notNull(),
    questionId: varchar("question_id", { length: 60 }).notNull(),
    responseType: varchar("response_type", { length: 20 }).notNull(),
    value: jsonb("value").notNull(),
    isSmartDefault: boolean("is_smart_default").default(false),
    modifiedFromDefault: boolean("modified_from_default").default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_responses_session_section").on(table.sessionId, table.section),
  ],
);

// =========================================================================
// SHARE LINKS — Public access to scoping reports
// =========================================================================
export const shareLinks = pgTable(
  "share_links",
  {
    id: varchar("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    sessionId: varchar("session_id").notNull(),
    shareCode: varchar("share_code", { length: 12 }).unique().notNull(),
    expiresAt: timestamp("expires_at"),
    viewCount: integer("view_count").default(0).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("idx_share_links_code").on(table.shareCode)],
);

// =========================================================================
// AUDIT LOG
// =========================================================================
export const auditLog = pgTable("audit_log", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  action: text("action").notNull(),
  section: varchar("section", { length: 40 }),
  fieldPath: text("field_path"),
  oldValue: jsonb("old_value"),
  newValue: jsonb("new_value"),
  source: varchar("source", { length: 20 }).default("user"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Zod schemas for validation
export const insertSessionSchema = createInsertSchema(scopingSessions);
export const insertResponseSchema = createInsertSchema(questionResponses);
