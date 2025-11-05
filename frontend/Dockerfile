# -----------
# build stage
# -----------

FROM node:22-alpine AS build

WORKDIR /client

COPY package*.json .

RUN npm install

COPY . .

RUN npm run build

# ----------------
# production stage
# ----------------


FROM node:22-alpine 

WORKDIR /client

RUN npm install -g serve

COPY --from=build /client/dist ./dist

EXPOSE 3000

CMD [ "serve", "-s", "dist", "-l", "3000" ]