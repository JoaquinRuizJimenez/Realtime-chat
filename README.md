# Primer paso
``````
Creacion de las carpetas backend y frontend usando mkdir.
``````
Dentro de backend usar __npm init -y__
Instalar dependencias:
``````
npm install express socket.io mongoose dotenv cors jsonwebtoken bcryptjs
``````
Despues volvemos a la carpeta de origen del repo, y creamos el proyecto de react vite con npm (--template react)
Entramos en frontend. npm install. npm install socket.io-client axios
## Segundo paso
``````
Dockerfile del backend
``````
El dockerfile de la carpeta backend. IMPORTANTE: modificar package.json para que este pendiente a los cambios de server.js (scripts{"dev": "node --watch server.js"})

Modificar el server.js
