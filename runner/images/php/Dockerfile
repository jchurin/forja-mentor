FROM php:8.4-cli-alpine
# Endurece PHP: sin funciones de ejecución de procesos ni acceso a URLs remotas
RUN { echo "disable_functions=exec,passthru,shell_exec,system,proc_open,popen,pcntl_exec,curl_exec,curl_multi_exec,mail"; echo "allow_url_fopen=Off"; echo "allow_url_include=Off"; echo "memory_limit=256M"; } > /usr/local/etc/php/conf.d/forja.ini
WORKDIR /tmp
