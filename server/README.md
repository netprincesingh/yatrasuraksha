# Backend part of the our Yatra Suraksha 

### This is an overview of codebase

File structure of the project

```

_seeder/
    ->adminSeeder.js
config/
    ->db.js

controllers
    ->incident.controller.js
    ->tourist.controller.js
    ->planner.controller.js
    ->auth.controller.js
    ->admin.controller.js

middleware/
    ->adminAuth.js
    ->auth.middleware.js

models/
    ->admin.model.js
    ->incident.model.js
    ->tourist.model.js
    ->place.model.js
    ->reportedIncident.js
    ->userPlace.model.js

routes/
    ->incident.routes.js
    ->tourist.routes.js
    ->planner.routes.js
    ->admin.route.js
    ->auth.route.js

services/
    ->socket.service.js
    ->email.service.js

app.js
server.js
.env


```
