#!/usr/bin/env bash
# Upload the Gatsby build in public/ to S3.
# Replaces gatsby-plugin-s3, whose dependencies (aws-sdk v2, request, proxy-agent) carry
# unfixable security advisories. Cache headers follow Gatsby's caching guidance:
# https://www.gatsbyjs.com/docs/how-to/previews-deploys-hosting/caching/
set -euo pipefail

BUCKET="${S3_BUCKET:-mameen-personal-website}"
DEST="s3://${BUCKET}"
ACL="public-read"

if [ ! -d public ]; then
    echo "public/ not found: run npm run build first" >&2
    exit 1
fi

# 1. Content-hashed assets: cache for a year. Uploaded first so new HTML never
#    points at a file that isn't there yet.
aws s3 sync public "$DEST" --acl "$ACL" \
    --cache-control "public, max-age=31536000, immutable" \
    --exclude "*" \
    --include "static/*" --include "*.js" --include "*.css" \
    --exclude "sw.js"

# 2. Everything else (HTML, page-data, sw.js, images, PDF): always revalidate,
#    so a new deploy shows up immediately.
aws s3 sync public "$DEST" --acl "$ACL" \
    --cache-control "public, max-age=0, must-revalidate" \
    --exclude "static/*" --exclude "*.js" --exclude "*.css" \
    --include "sw.js"

# The CLI doesn't know the .webmanifest type; set it so browsers accept the manifest.
if [ -f public/manifest.webmanifest ]; then
    aws s3 cp public/manifest.webmanifest "$DEST/manifest.webmanifest" --acl "$ACL" \
        --cache-control "public, max-age=0, must-revalidate" \
        --content-type "application/manifest+json"
fi

# 3. Remove files that are no longer part of the build.
aws s3 sync public "$DEST" --delete --acl "$ACL" --size-only
