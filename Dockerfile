FROM node:24-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source code and build the application
COPY . .
RUN npm run build

# Expose port and start Next.js production server
EXPOSE 3000
CMD ["npm", "start"]
