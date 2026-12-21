# Updating the upstream version

"Upstream" is the Docker image `ghcr.io/jo-inc/camofox-browser`, published by
the upstream GitHub workflow (`.github/workflows/docker.yml`) on every GitHub
release. That workflow builds the image from upstream's `Dockerfile.ci`, not
from the default `Dockerfile`: `Dockerfile.ci` runs as root with the browser
baked under `/root/.cache/camoufox`, while the default file's non-root layout
described in some release notes is not what the published image uses.

## Determining the upstream version

The current pin lives in `startos/manifest/index.ts` as
`images['camofox-browser'].source.dockerTag`. Upstream also publishes
`camoufox-backup-*` releases with no image, so `releases/latest` can return a
tag that has no published image. List releases and take the newest `vX.Y.Z`
release whose image tag exists in the registry:

```bash
curl -s 'https://api.github.com/repos/jo-inc/camofox-browser/releases?per_page=30' \
  | jq -r '.[].tag_name'
```

The image tag is the release tag without the leading `v` (release `v1.19.0`
→ image tag `1.19.0`). The registry requires a pull token to list tags, and a
release can exist without an image tag:

```bash
TOKEN=$(curl -s 'https://ghcr.io/token?scope=repository:jo-inc/camofox-browser:pull' | jq -r .token)
curl -s -H "Authorization: Bearer $TOKEN" \
  'https://ghcr.io/v2/jo-inc/camofox-browser/tags/list?n=200' \
  | jq -r '.tags[]'
```

Confirm the chosen tag is multi-arch (`linux/amd64` and `linux/arm64`) with:

```bash
docker manifest inspect 'ghcr.io/jo-inc/camofox-browser:1.19.0' \
  | jq -r '.manifests[] | select(.platform.architecture != "unknown") | "\(.platform.os)/\(.platform.architecture)"'
```

Read its index digest from the `docker-content-digest` response header:

```bash
TOKEN=$(curl -s 'https://ghcr.io/token?scope=repository:jo-inc/camofox-browser:pull' | jq -r .token)
curl -sI -H "Authorization: Bearer $TOKEN" \
  -H 'Accept: application/vnd.oci.image.index.v1+json' \
  'https://ghcr.io/v2/jo-inc/camofox-browser/manifests/1.19.0' \
  | grep -i docker-content-digest
```

## Applying the bump

1. Edit `startos/manifest/index.ts` — set the dockerTag to
   `ghcr.io/jo-inc/camofox-browser:<version>@sha256:<index digest>`, then
   verify the exact reference resolves for both architectures with
   `docker manifest inspect '<reference>'`.
2. Edit `startos/versions/current.ts` — set `version` to `<version>:0`, and
   refresh the release notes (translated) to name the upstream release.
3. Re-verify the image still runs as root and that `~/.camofox/{profiles,
   cookies, uploads}` under the image's home still match the mountpoints in
   `startos/main.ts` (the Camoufox engine layout and default directories have
   shifted between upstream releases before). The browser binary lives at
   `/root/.cache/camoufox` in the published image.
4. `make` and install-verify against a running host. (The SDK's build gate
   runs type-check, SDK lint, Prettier `--write` over `startos/`, and bundling
   itself; run `npx prettier --config
   node_modules/@start9labs/start-sdk/prettier.config.json --check startos`
   first if you want a non-mutating format check.)

The Camoufox engine version is pinned separately inside the upstream image by
its `CAMOUFOX_VERSION`/`CAMOUFOX_RELEASE` build args and does not need a
change here unless upstream documents an engine bump that requires it.
