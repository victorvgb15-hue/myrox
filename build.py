#!/usr/bin/env python3
"""Bundle the multi-file MyRox source into a single self-contained dist/index.html.

The dev source stays multi-file (easier to maintain); this produces one portable
HTML file (CDN deps + inline styles + inline JSX) for GitHub Pages / local open.
"""
import os
import pathlib

ROOT = pathlib.Path(__file__).parent
DIST = ROOT / "dist"
DIST.mkdir(exist_ok=True)

# JSX modules in load order
MODULES = [
    "src/lib/data.jsx",
    "src/lib/storage.jsx",
    "src/components/ui.jsx",
    "src/tabs/Eventos.jsx",
    "src/tabs/Comunidad.jsx",
    "src/tabs/Ranking.jsx",
    "src/tabs/Planes.jsx",
    "src/tabs/Logros.jsx",
    "src/components/AppShell.jsx",
    "src/main.jsx",
]

styles = (ROOT / "src/styles.css").read_text(encoding="utf-8")

script_blocks = []
for m in MODULES:
    code = (ROOT / m).read_text(encoding="utf-8")
    script_blocks.append(
        f'    <!-- {m} -->\n'
        f'    <script type="text/babel" data-presets="react">\n{code}\n    </script>'
    )
scripts = "\n\n".join(script_blocks)

html = f"""<!doctype html>
<html lang="es" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="theme-color" content="#0D0D0D" />
    <title>MyRox</title>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700;800&family=Barlow:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />

    <link
      rel="stylesheet"
      href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
      crossorigin=""
    />

    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {{
        theme: {{
          extend: {{
            colors: {{
              bg: "#0D0D0D",
              card: "#1A1A1A",
              "card-border": "#2A2A2A",
              primary: "#185FA5",
              gold: "#BA7517",
              success: "#1D9E75",
              danger: "#E24B4A",
              accent: "#7C5CFC",
              "evt-world": "#185FA5",
              "evt-major": "#BA7517",
              "evt-regional": "#1D9E75",
              "evt-open": "#8B5CF6",
            }},
            fontFamily: {{
              condensed: ['"Barlow Condensed"', "system-ui", "sans-serif"],
              sans: ['"Barlow"', "system-ui", "sans-serif"],
            }},
          }},
        }},
      }};
    </script>

    <style>
{styles}
    </style>
  </head>
  <body class="bg-bg text-white font-sans">
    <div id="root"></div>

    <script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
    <script
      src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
      integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
      crossorigin=""
    ></script>
    <script src="https://unpkg.com/@babel/standalone@7.25.6/babel.min.js"></script>

{scripts}
  </body>
</html>
"""

out = DIST / "index.html"
out.write_text(html, encoding="utf-8")
print(f"Wrote {out} ({len(html):,} bytes)")
