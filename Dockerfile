# Build the static portfolio and CV app.
FROM node:22-alpine AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY index.html cv.html vite.config.ts tsconfig.json ./
COPY public ./public
COPY src ./src
RUN npm run build:site

# Serve static assets on :80 with GET /healthz for k3s probes.
FROM nginx:1.27-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
COPY exports/Jiaqi_Zhao_CV.pdf exports/resume.json /usr/share/nginx/html/

EXPOSE 80
