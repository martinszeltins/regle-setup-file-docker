#!/bin/bash

PS4='+ [$(date +"%Y-%m-%d %T")] $ '
set -x

pnpm config set store-dir /.pnpm-store

nginx -g 'daemon off;'
