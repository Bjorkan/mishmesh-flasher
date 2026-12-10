# mishmesh Web Flasher

Unofficial community browser flasher for [mishmesh](https://github.com/burakcan/MeshCore-mishmesh), based on the MIT-licensed [MeshCore Web Flasher](https://github.com/meshcore-dev/flasher.meshcore.io). Not affiliated with or endorsed by the upstream developer.

## Install

Use desktop Chrome or Edge with USB data cable. Choose the exact board, BLE or USB companion build, and version. Back up node identity and settings first. Enter DFU mode (or double-tap reset), then select the bootloader port and Flash. If direct download fails, use Download to obtain the original ZIP and select it under Local ZIP. The selected official ZIP is checked against GitHub's SHA-256 and size before flashing. Alternatively download the UF2 and copy it to the mounted bootloader drive. Custom ZIPs are unverified: use only known application DFU packages. BLE refers to the companion connection, not wireless flashing. Raw console is diagnostic only; companion USB traffic can be binary.

## Deployment

1. In repository Settings → Pages, select GitHub Actions as source.
2. Run **Test, sync and deploy Pages**. It runs on main pushes and daily at 03:23 UTC, and publishes static metadata only. GitHub may disable schedules in inactive public repositories; manually run the workflow to resume.
3. For automatic browser flashing where GitHub blocks CORS, deploy the optional stateless Cloudflare Worker: `cd proxy && npx wrangler deploy`. Set repository Actions variable `FIRMWARE_PROXY_URL` to its HTTPS URL, then rerun the Pages workflow. No firmware is stored or mirrored by this repository or the Worker. Without a configured Worker, the direct-download/local-ZIP fallback works. Do not use an untrusted public proxy.

GitHub Pages is static and cannot itself proxy binary downloads. Proxy deployment requires a separate account; see HANDOVER.md. Upstream firmware and logo remain upstream assets. Seek upstream approval before public proxy operation or presenting the project as official.

## Development

Node 22: `npm test`, `npm run sync`, then serve the repository with `python3 -m http.server 8000`. The catalog tracks the five newest stable mishmesh tags globally, with available ZIP+UF2 pairs per board and connection type. Older versions do not support every board. Hash navigation works under GitHub Pages project paths. Generated metadata may be refreshed locally; deployments sync fresh metadata without committing firmware binaries.

Supported boards: Wio Tracker L1 / L1 Pro, Wio Tracker L1 E-Ink, GAT562 30S Mesh Kit. Firmware flashing is reused from upstream nRF52 serial DFU. Erase and bootloader replacement are intentionally not offered as unverified automated actions; use upstream recovery instructions. No physical hardware test has been completed.

## Credits and license

MIT; see LICENSE. Original MeshCore flasher contributors, mishmesh by burakcan, and Observer flasher by agessaman (CORS architecture reference). Firmware and graphics are governed by their upstream terms; this project contains no firmware binaries.
