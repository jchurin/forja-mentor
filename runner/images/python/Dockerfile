FROM python:3.13-alpine
# Imagen de ejecución: sin herramientas de red extra, sin pip en tiempo de ejecución.
RUN rm -rf /usr/local/lib/python3.13/ensurepip /usr/local/bin/pip* && adduser -D -u 10001 runner
WORKDIR /tmp
