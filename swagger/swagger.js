/**
 * @file swagger.js
 * @description Swagger spec (OpenAPI 3.0) - Port Russell API
 */
const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: { title: "Port Russell API", version: "1.0.0" },
    servers: [{ url: "http://localhost:3000" }],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },

      schemas: {
        Error: {
          type: "object",
          properties: {
            message: { type: "string", example: "Something went wrong" }
          }
        },

        // -------- AUTH
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "test@test.com" },
            password: { type: "string", example: "123456" }
          }
        },
        LoginResponse: {
          type: "object",
          properties: {
            token: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." }
          }
        },

        // -------- USERS
        UserCreate: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "new@test.com" },
            password: { type: "string", example: "123456" },
            name: { type: "string", example: "John Doe" }
          }
        },
        UserUpdate: {
          type: "object",
          properties: {
            password: { type: "string", example: "newPassword123" },
            name: { type: "string", example: "Jane Doe" }
          }
        },
        User: {
          type: "object",
          properties: {
            _id: { type: "string", example: "65f2f8c9b8c2a1a2b3c4d5e6" },
            email: { type: "string", example: "new@test.com" },
            name: { type: "string", example: "John Doe" }
          }
        },

        // -------- CATWAYS
        CatwayCreate: {
          type: "object",
          required: ["catwayNumber", "type", "catwayState"],
          properties: {
            catwayNumber: { type: "integer", example: 12 },
            type: { type: "string", example: "long" },
            catwayState: { type: "string", example: "available" }
          }
        },
        CatwayUpdateState: {
          type: "object",
          required: ["catwayState"],
          properties: {
            catwayState: { type: "string", example: "maintenance" }
          }
        },
        Catway: {
          type: "object",
          properties: {
            _id: { type: "string", example: "65f2f8c9b8c2a1a2b3c4d5e6" },
            catwayNumber: { type: "integer", example: 12 },
            type: { type: "string", example: "long" },
            catwayState: { type: "string", example: "available" }
          }
        },

        // -------- RESERVATIONS
        ReservationCreate: {
          type: "object",
          required: ["clientName", "boatName", "checkIn", "checkOut"],
          properties: {
            clientName: { type: "string", example: "Alice" },
            boatName: { type: "string", example: "Blue Pearl" },
            checkIn: { type: "string", example: "2026-02-11" },
            checkOut: { type: "string", example: "2026-02-15" }
          }
        },
        ReservationUpdate: {
          type: "object",
          required: ["reservationId"],
          properties: {
            reservationId: { type: "string", example: "65f2f8c9b8c2a1a2b3c4d5e6" },
            clientName: { type: "string", example: "Alice" },
            boatName: { type: "string", example: "Blue Pearl" },
            checkIn: { type: "string", example: "2026-02-12" },
            checkOut: { type: "string", example: "2026-02-16" }
          }
        },
        Reservation: {
          type: "object",
          properties: {
            _id: { type: "string", example: "65f2f8c9b8c2a1a2b3c4d5e6" },
            catwayNumber: { type: "integer", example: 12 },
            clientName: { type: "string", example: "Alice" },
            boatName: { type: "string", example: "Blue Pearl" },
            checkIn: { type: "string", example: "2026-02-11" },
            checkOut: { type: "string", example: "2026-02-15" }
          }
        }
      }
    }
  },

  apis: []
};

const spec = swaggerJSDoc(options);

// Helpers
const jsonBody = (schemaRef) => ({
  required: true,
  content: {
    "application/json": {
      schema: { $ref: schemaRef }
    }
  }
});

const stdResponses = {
  400: { description: "Bad Request", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
  401: { description: "Unauthorized", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
  404: { description: "Not Found", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } },
  500: { description: "Server Error", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } }
};

spec.paths = {
  // ---------------- AUTH
  "/login": {
    post: {
      summary: "Connexion",
      requestBody: jsonBody("#/components/schemas/LoginRequest"),
      responses: {
        200: {
          description: "Connexion réussie",
          content: { "application/json": { schema: { $ref: "#/components/schemas/LoginResponse" } } }
        },
        ...stdResponses
      }
    }
  },

  "/logout": {
    get: {
      summary: "Déconnexion",
      security: [{ bearerAuth: [] }],
      responses: {
        200: { description: "Déconnexion OK" },
        ...stdResponses
      }
    }
  },

  // ---------------- CATWAYS
  "/catways": {
    get: {
      summary: "Lister les catways",
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: "Liste des catways",
          content: {
            "application/json": {
              schema: { type: "array", items: { $ref: "#/components/schemas/Catway" } }
            }
          }
        },
        ...stdResponses
      }
    },
    post: {
      summary: "Créer un catway",
      security: [{ bearerAuth: [] }],
      requestBody: jsonBody("#/components/schemas/CatwayCreate"),
      responses: {
        201: {
          description: "Catway créé",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Catway" } } }
        },
        ...stdResponses
      }
    }
  },

  "/catways/{id}": {
    get: {
      summary: "Détail d’un catway (id = catwayNumber)",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 }
      ],
      responses: {
        200: {
          description: "Catway",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Catway" } } }
        },
        ...stdResponses
      }
    },
    put: {
      summary: "Modifier uniquement catwayState",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 }
      ],
      requestBody: jsonBody("#/components/schemas/CatwayUpdateState"),
      responses: {
        200: {
          description: "Catway mis à jour",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Catway" } } }
        },
        ...stdResponses
      }
    },
    delete: {
      summary: "Supprimer un catway",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 }
      ],
      responses: {
        200: { description: "Catway supprimé" },
        ...stdResponses
      }
    }
  },

  // ---------------- RESERVATIONS
  "/catways/{id}/reservations": {
    get: {
      summary: "Lister réservations d’un catway",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 }
      ],
      responses: {
        200: {
          description: "Liste des réservations",
          content: {
            "application/json": {
              schema: { type: "array", items: { $ref: "#/components/schemas/Reservation" } }
            }
          }
        },
        ...stdResponses
      }
    },
    post: {
      summary: "Créer réservation",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 }
      ],
      requestBody: jsonBody("#/components/schemas/ReservationCreate"),
      responses: {
        201: {
          description: "Réservation créée",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Reservation" } } }
        },
        ...stdResponses
      }
    },
    put: {
      summary: "Modifier réservation (reservationId dans body)",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 }
      ],
      requestBody: jsonBody("#/components/schemas/ReservationUpdate"),
      responses: {
        200: {
          description: "Réservation modifiée",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Reservation" } } }
        },
        ...stdResponses
      }
    }
  },

  "/catway/{id}/reservations/{idReservation}": {
    get: {
      summary: "Détail réservation",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 },
        { name: "idReservation", in: "path", required: true, schema: { type: "string" }, example: "65f2f8c9b8c2a1a2b3c4d5e6" }
      ],
      responses: {
        200: {
          description: "Réservation",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Reservation" } } }
        },
        ...stdResponses
      }
    },
    delete: {
      summary: "Supprimer réservation",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" }, example: 12 },
        { name: "idReservation", in: "path", required: true, schema: { type: "string" }, example: "65f2f8c9b8c2a1a2b3c4d5e6" }
      ],
      responses: {
        200: { description: "Réservation supprimée" },
        ...stdResponses
      }
    }
  },

  // ---------------- USERS
  "/users": {
    get: {
      summary: "Lister utilisateurs",
      security: [{ bearerAuth: [] }],
      responses: {
        200: {
          description: "Liste des utilisateurs",
          content: {
            "application/json": {
              schema: { type: "array", items: { $ref: "#/components/schemas/User" } }
            }
          }
        },
        ...stdResponses
      }
    },
  post: {
    tags: ["Users"],
    summary: "Créer un utilisateur",
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: ["email", "password"],
            properties: {
              email: {
                type: "string",
                example: "test@test.com"
              },
              password: {
                type: "string",
                example: "123456"
              },
              username: {
                type: "string",
                example: "John Doe"
              }
            }
          }
        }
      }
    },
    responses: {
      201: {
        description: "Utilisateur créé"
      },
      400: {
        description: "Bad request"
      }
    }
  }
  },

  "/users/{email}": {
    get: {
      summary: "Détail utilisateur",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "email", in: "path", required: true, schema: { type: "string" }, example: "new@test.com" }
      ],
      responses: {
        200: {
          description: "Utilisateur",
          content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } }
        },
        ...stdResponses
      }
    },
    put: {
      summary: "Modifier utilisateur",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "email", in: "path", required: true, schema: { type: "string" }, example: "new@test.com" }
      ],
      requestBody: jsonBody("#/components/schemas/UserUpdate"),
      responses: {
        200: {
          description: "Utilisateur modifié",
          content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } }
        },
        ...stdResponses
      }
    },
    delete: {
      summary: "Supprimer utilisateur",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "email", in: "path", required: true, schema: { type: "string" }, example: "new@test.com" }
      ],
      responses: {
        200: { description: "Utilisateur supprimé" },
        ...stdResponses
      }
    }
  }
};

module.exports = spec;

