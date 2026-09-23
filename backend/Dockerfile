# Version de node (misma que en mi pc)
FROM node:24.21.0-alpine

#Directorio de trabajo DENTRO del contenedor
WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

# Puerto del servidor
EXPOSE 5000

CMD ["npm", "run", "dev"]

