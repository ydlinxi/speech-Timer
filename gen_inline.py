import json, base64

manifest = {
    "name": "头马计时 - Toastmasters Timer",
    "short_name": "头马计时",
    "description": "头马俱乐部演讲计时系统",
    "start_url": ".",
    "display": "standalone",
    "orientation": "portrait",
    "background_color": "#0c0f1a",
    "theme_color": "#6c63ff",
    "icons": []
}

for s in [192, 512]:
    path = f"icons/icon-{s}.png"
    with open(path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode()
    manifest["icons"].append({
        "src": f"data:image/png;base64,{b64}",
        "sizes": f"{s}x{s}",
        "type": "image/png",
        "purpose": "any maskable"
    })

manifest_json = json.dumps(manifest, ensure_ascii=False)
manifest_b64 = base64.b64encode(manifest_json.encode("utf-8")).decode()
manifest_dataurl = f"data:application/manifest+json;base64,{manifest_b64}"

with open("icons/manifest_dataurl.txt", "w") as f:
    f.write(manifest_dataurl)

with open("icons/icon-192.png", "rb") as f:
    icon_b64 = base64.b64encode(f.read()).decode()
with open("icons/icon-192-dataurl.txt", "w") as f:
    f.write(f"data:image/png;base64,{icon_b64}")

print("Done")
