import { z } from "zod";
export * from "./schema";
import {
  profiles, subjects, rooms, classes, enrollments,
  timetables, grades, messages, payments,
  insertProfileSchema, insertSubjectSchema, insertRoomSchema, insertClassSchema,
  insertEnrollmentSchema, insertTimetableSchema, insertGradeSchema, insertMessageSchema, insertPaymentSchema
} from "./schema";

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
};

export const api = {
  profiles: {
    list: {
      method: "GET" as const,
      path: "/api/profiles" as const,
      responses: {
        200: z.array(z.custom<typeof profiles.$inferSelect>()),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/profiles/:userId" as const,
      responses: {
        200: z.custom<typeof profiles.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    upsert: {
      method: "POST" as const,
      path: "/api/profiles" as const,
      input: insertProfileSchema,
      responses: {
        200: z.custom<typeof profiles.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },
  users: {
    list: {
      method: "GET" as const,
      path: "/api/users" as const,
      responses: {
        200: z.array(z.object({
          id: z.string(),
          email: z.string().nullable(),
          firstName: z.string().nullable(),
          lastName: z.string().nullable(),
          profileImageUrl: z.string().nullable()
        })),
      }
    }
  },
  subjects: {
    list: {
      method: "GET" as const,
      path: "/api/subjects" as const,
      responses: { 200: z.array(z.custom<typeof subjects.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/subjects" as const,
      input: insertSubjectSchema,
      responses: { 201: z.custom<typeof subjects.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/subjects/:id" as const,
      input: insertSubjectSchema.partial(),
      responses: { 200: z.custom<typeof subjects.$inferSelect>(), 404: errorSchemas.notFound },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/subjects/:id" as const,
      responses: { 204: z.void(), 404: errorSchemas.notFound },
    }
  },
  rooms: {
    list: {
      method: "GET" as const,
      path: "/api/rooms" as const,
      responses: { 200: z.array(z.custom<typeof rooms.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/rooms" as const,
      input: insertRoomSchema,
      responses: { 201: z.custom<typeof rooms.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/rooms/:id" as const,
      input: insertRoomSchema.partial(),
      responses: { 200: z.custom<typeof rooms.$inferSelect>(), 404: errorSchemas.notFound },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/rooms/:id" as const,
      responses: { 204: z.void(), 404: errorSchemas.notFound },
    }
  },
  classes: {
    list: {
      method: "GET" as const,
      path: "/api/classes" as const,
      responses: { 200: z.array(z.custom<typeof classes.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/classes" as const,
      input: insertClassSchema,
      responses: { 201: z.custom<typeof classes.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/classes/:id" as const,
      input: insertClassSchema.partial(),
      responses: { 200: z.custom<typeof classes.$inferSelect>(), 404: errorSchemas.notFound },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/classes/:id" as const,
      responses: { 204: z.void(), 404: errorSchemas.notFound },
    }
  },
  enrollments: {
    list: {
      method: "GET" as const,
      path: "/api/enrollments" as const,
      responses: { 200: z.array(z.custom<typeof enrollments.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/enrollments" as const,
      input: insertEnrollmentSchema,
      responses: { 201: z.custom<typeof enrollments.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/enrollments/:id" as const,
      input: insertEnrollmentSchema.partial(),
      responses: { 200: z.custom<typeof enrollments.$inferSelect>(), 404: errorSchemas.notFound },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/enrollments/:id" as const,
      responses: { 204: z.void(), 404: errorSchemas.notFound },
    }
  },
  timetables: {
    list: {
      method: "GET" as const,
      path: "/api/timetables" as const,
      responses: { 200: z.array(z.custom<typeof timetables.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/timetables" as const,
      input: insertTimetableSchema,
      responses: { 201: z.custom<typeof timetables.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/timetables/:id" as const,
      input: insertTimetableSchema.partial(),
      responses: { 200: z.custom<typeof timetables.$inferSelect>(), 404: errorSchemas.notFound },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/timetables/:id" as const,
      responses: { 204: z.void(), 404: errorSchemas.notFound },
    }
  },
  grades: {
    list: {
      method: "GET" as const,
      path: "/api/grades" as const,
      responses: { 200: z.array(z.custom<typeof grades.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/grades" as const,
      input: insertGradeSchema,
      responses: { 201: z.custom<typeof grades.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/grades/:id" as const,
      input: insertGradeSchema.partial(),
      responses: { 200: z.custom<typeof grades.$inferSelect>(), 404: errorSchemas.notFound },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/grades/:id" as const,
      responses: { 204: z.void(), 404: errorSchemas.notFound },
    }
  },
  messages: {
    list: {
      method: "GET" as const,
      path: "/api/messages" as const,
      responses: { 200: z.array(z.custom<typeof messages.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/messages" as const,
      input: insertMessageSchema,
      responses: { 201: z.custom<typeof messages.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/messages/:id" as const,
      input: insertMessageSchema.partial(),
      responses: { 200: z.custom<typeof messages.$inferSelect>(), 404: errorSchemas.notFound },
    },
  },
  payments: {
    list: {
      method: "GET" as const,
      path: "/api/payments" as const,
      responses: { 200: z.array(z.custom<typeof payments.$inferSelect>()) },
    },
    create: {
      method: "POST" as const,
      path: "/api/payments" as const,
      input: insertPaymentSchema,
      responses: { 201: z.custom<typeof payments.$inferSelect>(), 400: errorSchemas.validation },
    },
    update: {
      method: "PUT" as const,
      path: "/api/payments/:id" as const,
      input: insertPaymentSchema.partial(),
      responses: { 200: z.custom<typeof payments.$inferSelect>(), 404: errorSchemas.notFound },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/payments/:id" as const,
      responses: { 204: z.void(), 404: errorSchemas.notFound },
    }
  },
  dashboard: {
    stats: {
      method: "GET" as const,
      path: "/api/dashboard/stats" as const,
      responses: {
        200: z.object({
          totalStudents: z.number(),
          totalTeachers: z.number(),
          totalClasses: z.number(),
          totalRevenue: z.number(),
        })
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
