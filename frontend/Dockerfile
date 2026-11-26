#сборка билда
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json .
RUN npm i
COPY . .
#собираем билд для развертывания приложения
RUN npm run build

#финальный образ
FROM nginx:alpine
#копируем билд, собранный на предыдущем этапе в образ nginx
COPY --from=build /app/dist /usr/share/nginx/html
#копируем конфиг nginx вместо дефолтного
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
