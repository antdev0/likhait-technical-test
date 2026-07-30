# bookworm (glibc) avoids Alpine/musl optional-dep breakage for Rollup native binaries
FROM node:18-bookworm-slim

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (explicit Rollup native binary: lockfile omits optional platform packages)
RUN npm install && npm install --no-save @rollup/rollup-linux-arm64-gnu

# Copy the rest of the application
COPY . .

# Expose port
EXPOSE 5173

# Start the development server
CMD ["npm", "run", "dev", "--", "--host"]