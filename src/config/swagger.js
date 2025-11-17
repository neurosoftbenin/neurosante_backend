const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'NeuroSanté API',
      version: '1.0.0',
      description: 'API de gestion de rendez-vous médicaux',
      contact: {
        name: 'NeuroSanté',
        email: 'florent.amamion@epitech.eu'
      }
    },
    servers: [
      {
        url: 'http://localhost:' + (process.env.PORT || 3000),
        description: 'Serveur de développement'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        Patient: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            nom: { type: 'string' },
            prenom: { type: 'string' },
            email: { type: 'string', format: 'email' },
            telephone: { type: 'string' },
            age: { type: 'integer' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Clinique: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            nom: { type: 'string' },
            email: { type: 'string', format: 'email' },
            telephone: { type: 'string' },
            localisation: { type: 'string' }
          }
        },
        RendezVous: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            cliniqueId: { type: 'integer' },
            specialiteId: { type: 'integer' },
            date: { type: 'string', format: 'date' },
            heureDebut: { type: 'string' },
            heureFin: { type: 'string' },
            motif: { type: 'string' },
            status: { type: 'string', enum: ['en_attente', 'validé', 'refusé'] }
          }
        },
        Error: {
          type: 'object',
          properties: {
            msg: { type: 'string' }
          }
        },
        PaginatedResponse: {
          type: 'object',
          properties: {
            data: { type: 'array' },
            pagination: {
              type: 'object',
              properties: {
                page: { type: 'integer' },
                limit: { type: 'integer' },
                total: { type: 'integer' },
                totalPages: { type: 'integer' }
              }
            }
          }
        }
      }
    },
    tags: [
      { name: 'Patient', description: 'Gestion des patients' },
      { name: 'Clinique', description: 'Gestion des cliniques' },
      { name: 'Rendez-vous', description: 'Gestion des rendez-vous' }
    ]
  },
  apis: ['./src/routes/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = { specs, swaggerUi };
