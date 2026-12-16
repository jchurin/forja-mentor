import { sqliteTable, text, integer, primaryKey, index } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  image: text("image"),
  goalRoleId: text("goal_role_id"),
  weeklyHours: integer("weekly_hours"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const sessions = sqliteTable(
  "sessions",
  {
    /** SHA-256 del token del cookie: un leak de la DB no permite secuestrar sesiones */
    id: text("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const oauthAccounts = sqliteTable(
  "oauth_accounts",
  {
    provider: text("provider").notNull(),
    providerUserId: text("provider_user_id").notNull(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.provider, t.providerUserId] })],
);

export const magicLinks = sqliteTable("magic_links", {
  tokenHash: text("token_hash").primaryKey(),
  email: text("email").notNull(),
  redirectTo: text("redirect_to").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
  usedAt: integer("used_at", { mode: "timestamp_ms" }),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  windowStart: integer("window_start").notNull(),
});

export const devMail = sqliteTable("dev_mail", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  to: text("to").notNull(),
  subject: text("subject").notNull(),
  url: text("url").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

export const lessonProgress = sqliteTable(
  "lesson_progress",
  {
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    lessonSlug: text("lesson_slug").notNull(),
    completedAt: integer("completed_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.lessonSlug] })],
);

export const activity = sqliteTable(
  "activity",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    type: text("type", { enum: ["lesson", "assessment", "plan", "milestone", "exercise"] }).notNull(),
    ref: text("ref").notNull(),
    xp: integer("xp").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("activity_user_idx").on(t.userId, t.createdAt)],
);

export const assessments = sqliteTable(
  "assessments",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    skillId: text("skill_id").notNull(),
    selfLevel: integer("self_level").notNull(),
    questionIds: text("question_ids", { mode: "json" }).$type<string[]>().notNull(),
    answers: text("answers", { mode: "json" }).$type<number[] | null>(),
    score: integer("score"),
    validatedLevel: integer("validated_level"),
    verdict: text("verdict", { enum: ["en-curso", "alineada", "sobreestimada", "subestimada"] }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
    finishedAt: integer("finished_at", { mode: "timestamp_ms" }),
  },
  (t) => [index("assessments_user_idx").on(t.userId, t.skillId)],
);

export const careerPlans = sqliteTable(
  "career_plans",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    roleId: text("role_id").notNull(),
    targetDate: text("target_date"),
    active: integer("active", { mode: "boolean" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("plans_user_idx").on(t.userId)],
);

export const planItems = sqliteTable(
  "plan_items",
  {
    id: text("id").primaryKey(),
    planId: text("plan_id").notNull().references(() => careerPlans.id, { onDelete: "cascade" }),
    skillId: text("skill_id").notNull(),
    targetLevel: integer("target_level").notNull(),
    position: integer("position").notNull(),
    done: integer("done", { mode: "boolean" }).notNull(),
  },
  (t) => [index("plan_items_plan_idx").on(t.planId)],
);

export const exerciseSubmissions = sqliteTable(
  "exercise_submissions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    exerciseId: text("exercise_id").notNull(),
    skillId: text("skill_id").notNull(),
    passed: integer("passed").notNull(),
    total: integer("total").notNull(),
    accepted: integer("accepted", { mode: "boolean" }).notNull(),
    code: text("code").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("submissions_user_idx").on(t.userId, t.exerciseId, t.createdAt)],
);

export const exerciseSolved = sqliteTable(
  "exercise_solved",
  {
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    exerciseId: text("exercise_id").notNull(),
    skillId: text("skill_id").notNull(),
    solvedAt: integer("solved_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.exerciseId] }), index("solved_user_skill_idx").on(t.userId, t.skillId)],
);

export const auditLog = sqliteTable(
  "audit_log",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: text("user_id"),
    event: text("event").notNull(),
    ipHash: text("ip_hash"),
    meta: text("meta", { mode: "json" }).$type<Record<string, unknown> | null>(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("audit_user_idx").on(t.userId, t.createdAt), index("audit_event_idx").on(t.event, t.createdAt)],
);
