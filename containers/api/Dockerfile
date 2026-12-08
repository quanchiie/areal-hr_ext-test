# Образ будет наполнен на неделе 2 (Node.js API)
FROM node:20-alpine

WORKDIR /usr/src/app

# Зависимости установим, когда добавим package.json
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "start"]
