#!/bin/zsh -l
# Doble clic para levantar Forja en http://localhost:3000
cd "$(dirname "$0")"
[ -s "$HOME/.nvm/nvm.sh" ] && source "$HOME/.nvm/nvm.sh"
./start.sh
