const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const PORT = process.env.PORT || 3000;

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "NeuroSanté API",
      version: "1.0.0",
      description:
        "API médicale pour la gestion des patients, cliniques et rendez-vous.\n\n" +
        "Documentation générée automatiquement via Swagger (style PetStore).",
      contact: {
        name: "NeuroSanté Support",
        email: "florent.amamion@epitech.eu",
      },
      license: {
        name: "MIT",
      },
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: "Serveur local (développement)",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      schemas: {
        Patient: {
          type: "object",
          required: ["nom", "prenom", "password", "age"],
          properties: {
            id: { type: "integer", example: 1 },
            nom: { type: "string", example: "Doe" },
            prenom: { type: "string", example: "John" },
            email: { type: "string", example: "john@example.com" },
            telephone: { type: "string", example: "+22960000000" },
            age: { type: "integer", example: 25 },
            createdAt: { type: "string", format: "date-time" },
          },
        },

        Clinique: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nom: { type: "string", example: "Clinique de Cotonou" },
            email: { type: "string", example: "contact@clinique.bj" },
            telephone: { type: "string", example: "+22961000000" },
            localisation: { type: "string", example: "Cotonou, Haie Vive" },
          },
        },

        RendezVous: {
          type: "object",
          properties: {
            id: { type: "integer", example: 12 },
            patientId: { type: "integer", example: 1 },
            cliniqueId: { type: "integer", example: 5 },
            specialiteId: { type: "integer", example: 3 },
            date: { type: "string", example: "2025-02-10" },
            heureDebut: { type: "string", example: "08:30" },
            heureFin: { type: "string", example: "09:00" },
            motif: { type: "string", example: "Consultation générale" },
            status: {
              type: "string",
              enum: ["en_attente", "validé", "refusé"],
              example: "en_attente",
            },
          },
        },

        Error: {
          type: "object",
          properties: {
            msg: { type: "string", example: "Une erreur est survenue." },
          },
        },
      },
    },

    tags: [
      { name: "Patient", description: "Gestion des patients" },
      { name: "Clinique", description: "Gestion des cliniques" },
      { name: "Rendez-vous", description: "Gestion des rendez-vous médicaux" },
      { name: "Authentification", description: "Connexion & sécurité" },
    ],
  },

  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

// Personnalisation PetStore
const swaggerUiOptions = {
  explorer: true,
  swaggerOptions: {
    deepLinking: true,
    displayRequestDuration: true,
    syntaxHighlight: true,
    persistAuthorization: true,
  },
  customCss: `
    .topbar-wrapper img {content:url("https://petstore.swagger.io/images/logo_small.png"); height:50px;}
    .swagger-ui .topbar { background-color: #1a1a1a; }
  `,
};

module.exports = {
  swaggerSpec,
  swaggerUi,
  swaggerUiOptions,
};
