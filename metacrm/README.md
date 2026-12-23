# MetaCRM

Run from the project folder (needs Docker and Node 18+). Use one terminal for each app.

    docker compose up -d
    cd backend  && npm install && npm start
    cd frontend && npm install && npm run dev

Open http://localhost:5173

## Project structure

The app uses a lightweight MVC-style structure:

- `backend/models/` contains database queries and record validation.
- `backend/controllers/` handles requests and responses.
- `backend/routes/` maps API URLs to controller actions.
- `frontend/src/models/` calls the backend API.
- `frontend/src/controllers/` groups the UI's data actions.
- `frontend/src/views/` contains the React pages and components.

## Demo: add a field without touching code

    docker exec -it metacrm_postgres psql -U crm -d metacrm

    INSERT INTO field_definitions (object_id, name, label, field_type, sort_order)
    SELECT id, 'phone', 'Phone', 'text', 6 FROM object_definitions WHERE name = 'lead';

Refresh the browser: Phone appears in the form and the table.

## Reset the database (deletes all data)

schema.sql only runs on an empty database. After editing it:

    docker compose down -v
    docker compose up -d
