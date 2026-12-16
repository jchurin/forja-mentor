FROM golang:1.24-alpine
ENV CGO_ENABLED=0 GOFLAGS=-buildvcs=false GOTOOLCHAIN=local
# Precompila la biblioteca estándar para que cada ejecución compile rápido
RUN mkdir -p /opt/gocache && GOCACHE=/opt/gocache go build std && chmod -R a+rX /opt/gocache
WORKDIR /tmp
