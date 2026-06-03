#!/bin/bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm use 20

cd /home/alvaro/Escritorio/AFN/Landing/afn-web
exec bun run dev > /tmp/afn-dev.log 2>&1
