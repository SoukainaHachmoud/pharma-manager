# PharmaManager

Application de gestion de pharmacie 

## Stack Technique

- **Backend** : Django 6 + Django REST Framework + PostgreSQL
- **Frontend** : React.js (Vite)
- **Documentation API** : Swagger (drf-spectacular)

## Structure du projet
```
pharma-manager/
├── backend/        # API Django REST
│   ├── apps/
│   │   ├── categories/
│   │   ├── medicaments/
│   │   └── ventes/
│   ├── config/
│   │   └── settings/
│   ├── fixtures/
│   └── manage.py
└── frontend/       # Application React
    └── src/
        ├── api/
        ├── components/
        ├── hooks/
        └── pages/
```

## Installation Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt
cp .env.example .env           # Configurer les variables
python manage.py migrate
python manage.py loaddata fixtures/initial_data.json
python manage.py createsuperuser
python manage.py runserver
```

## Variables d'environnement Backend (.env)
```
DEBUG=True
SECRET_KEY=your-secret-key-here
DB_NAME=pharma_db
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432
```

## Installation Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Variable d'environnement Frontend (.env)
```
VITE_API_URL=http://127.0.0.1:8000/api/v1
```

## Documentation API

Swagger UI disponible sur : **http://localhost:8000/api/schema/swagger-ui/**

## Endpoints principaux

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/v1/medicaments/ | Liste des médicaments |
| POST | /api/v1/medicaments/ | Créer un médicament |
| DELETE | /api/v1/medicaments/{id}/ | Soft delete |
| GET | /api/v1/medicaments/alertes/ | Stock bas |
| GET | /api/v1/categories/ | Liste des catégories |
| POST | /api/v1/ventes/ | Créer une vente |
| POST | /api/v1/ventes/{id}/annuler/ | Annuler une vente |

## Fonctionnalités

- Gestion complète des médicaments (CRUD + soft delete)
- Alertes automatiques stock bas
- Enregistrement des ventes avec déduction automatique du stock
- Annulation de vente avec réintégration du stock
- Snapshot du prix au moment de la vente
- Dashboard avec statistiques en temps réel
- Documentation Swagger complète