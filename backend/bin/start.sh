#!/bin/bash

# Create or migrate the database before booting (docker-entrypoint's own
# db:prepare check only matches a bare `./bin/rails server` command, which
# this script's dual-server setup never invokes directly).
./bin/rails db:prepare

# Start Rails API server on port 3001 in the background
./bin/rails server -p 3001 &

# Start Next.js standalone server on port 3000
PORT=3000 HOSTNAME="0.0.0.0" node frontend/server.js &

# Wait for any process to exit
wait -n

# Exit with status of process that exited first
exit $?
