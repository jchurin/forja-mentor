#!/bin/sh
# Los volúmenes de Railway se montan como root: se ajusta el dueño de /data y luego
# el proceso de la app corre como el usuario sin privilegios "node".
set -e
if [ "$(id -u)" = "0" ]; then
  mkdir -p /data
  chown -R node:node /data
  export HOME=/home/node
  exec setpriv --reuid=node --regid=node --init-groups "$@"
fi
exec "$@"
