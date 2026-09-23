FROM node:24.21.0-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

# Default Vite port
EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]