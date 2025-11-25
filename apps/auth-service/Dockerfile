FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN if [ -f package-lock.json ] || [ -f npm-shrinkwrap.json ]; then \
			npm ci; \
		else \
			npm install; \
		fi

COPY . .

RUN npm run build

EXPOSE 5000

CMD ["node", "dist/apps/auth-service/main.js"]