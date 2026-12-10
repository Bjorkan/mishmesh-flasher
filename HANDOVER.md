# Handover

- Transfer the GitHub repository through Settings → General → Transfer ownership.
- Check Pages source, environment permissions, deployment URL, scheduled workflow and repository Actions variables after transfer.
- If the optional Worker is used, deploy the same source under the new maintainer's Cloudflare account, change FIRMWARE_PROXY_URL and redeploy Pages. Do not transfer personal API tokens. Delete the old Worker only after verifying the new endpoint.
- Keep upstream firmware source fixed to the official mishmesh repository unless the maintainer explicitly migrates it.
- Run npm test and check release catalog, ZIP/UF2 downloads, hash links, Web Serial permissions and proxy CORS.
- On actual hardware, test each board and BLE/USB build, DFU entry, update from stock MeshCore, update from mishmesh, return to stock, identity/settings retention, and recovery via UF2. Back up first.
- Remove unofficial branding only after the developer accepts adoption. Review firmware redistribution/proxy permissions and logo use with upstream.
