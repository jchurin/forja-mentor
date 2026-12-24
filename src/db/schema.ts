import { sqliteTable, text, integer, primaryKey, index, uniqueIndex } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  /** scrypt$N$r$p$salt$hash (base64). Nulo para cuentas creadas solo con Google. */
  passwordHash: text("password_hash"),
  name: text("name"),
  image: text("image"),
  goalRoleId: text("goal_role_id"),
  weeklyHours: integer("weekly_hours"),
  /** IANA (p. ej. America/Argentina/Buenos_Aires), validada contra Intl. */
  timeZone: text("time_zone"),
  /** Identificador aleatorio del perfil público; nulo = perfil privado. */
  publicId: text("public_id").unique(),
  /** Meta diaria de XP (nulo = 10, una lección). Un día suma a la racha cuando se cumple. */
  dailyGoalXp: integer("daily_goal_xp"),
  lastLessonSlug: text("last_lesson_slug"),
  lastLessonAt: integer("last_lesson_at", { mode: "timestamp_ms" }),
  streakFreezes: integer("streak_freezes").notNull().default(0),
  xpRedeemed: integer("xp_redeemed").notNull().default(0),
  leagueOptOut: integer("league_opt_out", { mode: "boolean" }).notNull().default(false),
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

export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  windowStart: integer("window_start").notNull(),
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
    type: text("type", { enum: ["lesson", "assessment", "plan", "milestone", "exercise", "review"] }).notNull(),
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

export const recoveryCodes = sqliteTable(
  "recovery_codes",
  {
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    codeHash: text("code_hash").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
    usedAt: integer("used_at", { mode: "timestamp_ms" }),
  },
  (t) => [primaryKey({ columns: [t.userId, t.codeHash] })],
);

export const eventCounts = sqliteTable(
  "event_counts",
  {
    day: text("day").notNull(),
    name: text("name").notNull(),
    ref: text("ref").notNull(),
    count: integer("count").notNull(),
  },
  (t) => [primaryKey({ columns: [t.day, t.name, t.ref] })],
);

export const lessonFeedback = sqliteTable(
  "lesson_feedback",
  {
    id: text("id").primaryKey(),
    lessonSlug: text("lesson_slug").notNull(),
    userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
    helpful: integer("helpful", { mode: "boolean" }).notNull(),
    comment: text("comment"),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("feedback_lesson_idx").on(t.lessonSlug, t.createdAt)],
);

export const reviewItems = sqliteTable(
  "review_items",
  {
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    questionId: text("question_id").notNull(),
    skillId: text("skill_id").notNull(),
    intervalDays: integer("interval_days").notNull(),
    dueAt: integer("due_at", { mode: "timestamp_ms" }).notNull(),
    lapses: integer("lapses").notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.questionId] }), index("review_due_idx").on(t.userId, t.dueAt)],
);

export const streakFreezeDays = sqliteTable(
  "streak_freeze_days",
  {
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    day: text("day").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.day] })],
);

export const gemLedger = sqliteTable(
  "gem_ledger",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    delta: integer("delta").notNull(),
    reason: text("reason").notNull(),
    ref: text("ref").notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [uniqueIndex("gem_ledger_once_idx").on(t.userId, t.reason, t.ref)],
);

export const leagueMembers = sqliteTable(
  "league_members",
  {
    week: text("week").notNull(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    tier: integer("tier").notNull(),
    groupId: text("group_id").notNull(),
    joinedAt: integer("joined_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.week, t.userId] }), index("league_group_idx").on(t.week, t.groupId)],
);

export const gemOrders = sqliteTable(
  "gem_orders",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    packId: text("pack_id").notNull(),
    gems: integer("gems").notNull(),
    amount: integer("amount").notNull(),
    currency: text("currency").notNull(),
    status: text("status", { enum: ["pending", "approved", "rejected", "refunded"] }).notNull(),
    providerRef: text("provider_ref"),
    paymentId: text("payment_id"),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("gem_orders_user_idx").on(t.userId, t.createdAt)],
);

export const withdrawalRequests = sqliteTable("withdrawal_requests", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  orderId: text("order_id"),
  email: text("email").notNull(),
  detail: text("detail"),
  status: text("status", { enum: ["open", "done"] }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});
