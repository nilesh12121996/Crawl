#!/usr/bin/env bash
echo "running Crawl server and client"
(python3 app.py & expo start --web)
#(trap 'kill %1; kill %2' SIGINT; python3 app.py | tee server.log | sed -e 's/^/[Server] /' & npm run start | tee frontend.log | sed -e 's/^/[Frontend] /' & wait