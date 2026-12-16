FROM eclipse-temurin:21-jdk-alpine
ARG KOTLIN_VERSION=2.1.10
RUN apk add --no-cache bash curl unzip \
 && curl -fsSL -o /tmp/k.zip "https://github.com/JetBrains/kotlin/releases/download/v${KOTLIN_VERSION}/kotlin-compiler-${KOTLIN_VERSION}.zip" \
 && unzip -q /tmp/k.zip -d /opt && rm /tmp/k.zip && apk del curl unzip
ENV PATH="/opt/kotlinc/bin:${PATH}" JAVA_OPTS="-XX:+UseSerialGC -Xmx512m"
WORKDIR /tmp
