FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine
# Compilamos con Roslyn (csc) directamente: rápido y sin NuGet/red en tiempo de ejecución.
RUN mkdir -p /opt/forja \
 && printf '%s\n' '{"runtimeOptions":{"tfm":"net8.0","framework":{"name":"Microsoft.NETCore.App","version":"8.0.0"}}}' > /opt/forja/App.runtimeconfig.json \
 && printf '%s\n' \
   '#!/bin/sh' \
   'set -e' \
   'CSC=$(ls /usr/share/dotnet/sdk/*/Roslyn/bincore/csc.dll | head -1)' \
   'REFS=""' \
   'for f in /usr/share/dotnet/packs/Microsoft.NETCore.App.Ref/*/ref/net8.0/*.dll; do REFS="$REFS -r:$f"; done' \
   'dotnet "$CSC" -nologo -langversion:latest -nullable:enable -optimize+ -target:exe -out:App.dll $REFS Program.cs' \
   'cp /opt/forja/App.runtimeconfig.json .' > /opt/forja/csc.sh \
 && chmod 755 /opt/forja/csc.sh
ENV DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1 DOTNET_gcServer=0
WORKDIR /tmp
