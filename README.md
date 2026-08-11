
```bash
├── .devcontainer/
│   ├── devcontainer.json
│   └── docker-compose.dev.yml
├── frontend/                     # React (Vite) LIFF App
│   ├── src/
│   │   ├── App.jsx
│   │   └── liff.js
│   ├── staticwebapp.config.json  # Azure Static Web App Routing & Headers
│   └── Dockerfile                # Production container for Azure Web App (Preview)
├── backend/                      # Strapi CMS
│   ├── config/
│   ├── src/
│   ├── Dockerfile
│   └── Dockerfile.dev
├── .github/
│   └── workflows/                # Azure CI/CD Actions
│       ├── azure-webapp-preview.yml
│       └── azure-static-webapp.yml
└── docker-compose.dev.yml        # Main dev stack (Strapi + Postgres + React)
```