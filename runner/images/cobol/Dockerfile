# GnuCOBOL 3 (compila COBOL a C y luego a binario con gcc)
FROM debian:bookworm-slim
RUN apt-get update \
 && apt-get install -y gnucobol3 gcc libc6-dev \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /tmp
