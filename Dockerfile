FROM telkomindonesia/alpine:nodejs-12 as node-builder

ARG ARGS_NODE_BUILD=development

ENV BABEL_DISABLE_CACHE=1

WORKDIR /usr/src/app

COPY package*.json ./

RUN apk add --update --no-cache --virtual .build-dev \
  build-base \
  python \
  python-dev \
  cairo-dev \
  jpeg-dev \
  pango-dev \
  && npm i canvas --build-from-source \
  && npm i -g npm \
  && npm i -g node-gyp \
  && npm i --legacy-peer-deps \
  && apk del .build-dev

COPY . .

RUN npm run build

# nginx
FROM telkomindonesia/alpine:nginx-1.12.2-novol

ARG ARGS_NGINX_CRS_PATH=/

WORKDIR /var/www/data/html

USER root

RUN sed -i -e 's|try_files $uri $uri/ =404;|try_files $uri '"${ARGS_NGINX_CRS_PATH}"'index.html =404;|g' \
  /usr/local/docker/etc/nginx/conf.d/default.conf

USER user

COPY --from=node-builder /usr/src/app/build/ .${ARGS_NGINX_CRS_PATH}
