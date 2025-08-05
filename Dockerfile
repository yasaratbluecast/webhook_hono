### Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /usr/src/app
# Copy package files
COPY package*.json ./
COPY prisma ./prisma
# Install all dependencies
RUN npm install
RUN npx prisma generate
# Copy all source files including Prisma schema
COPY . .
# Build the application (this runs db:generate && nest build)
RUN npm run build

### Stage 2: Production
FROM node:22-alpine
WORKDIR /usr/src/app
# Copy package files
COPY package*.json ./
# Copy Prisma schema
COPY prisma ./prisma
# Install production dependencies
RUN npm install --production
# Copy built application
COPY --from=builder /usr/src/app/dist ./dist
# Generate Prisma client for production
RUN npx prisma generate
# Expose port
EXPOSE 3000
# Start application
CMD ["npm", "run", "start"]