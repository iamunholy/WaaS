FROM node:20-alpine

WORKDIR /usr/src/app

# Install dependencies
COPY package*.json ./
COPY prisma ./prisma/
RUN npm install

# Generate Prisma client
RUN npx prisma generate

# Copy source code
COPY . .

# Build the application
RUN npm run build

EXPOSE 3001

# Command to run migrations (if DB is ready) and start the server
CMD ["sh", "-c", "npx prisma db push && npm run start:prod"]
