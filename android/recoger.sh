#!/usr/bin/env bash
# Reúne dentro de la APK todas las guías (tal cual se publican: cifradas en .cif),
# gate.json para la contraseña y MathJax 3 para que las fórmulas salgan sin conexión.
set -euo pipefail
AQUI=$(cd "$(dirname "$0")" && pwd)
PORTAL=$(cd "$AQUI/.." && pwd)
A="$AQUI/app/src/main/assets"
rm -rf "$A"; mkdir -p "$A/web"

echo "== Portal GIEIA-UPCT"
mkdir -p "$A/web/GIEIA-UPCT"
tar -C "$PORTAL" --exclude=./.git --exclude=./.github --exclude=./android --exclude=./scripts \
  --exclude=./worker --exclude=./registro.txt -cf - . | tar -C "$A/web/GIEIA-UPCT" -xf -

# Guías que viven en su propio repositorio: las que el índice enlaza con dirección completa.
EXTERNAS=$(grep -oE "https://helionacon-ui\.github\.io/[A-Za-z0-9._-]+/" "$PORTAL/index.html" \
  | sed -E 's#https://helionacon-ui\.github\.io/##; s#/$##' | sort -u | grep -viE '^(gieia-upct|jeralab)$' || true)
TMP=$(mktemp -d)
for r in $EXTERNAS; do
  echo "== $r"
  if git ls-remote --exit-code --heads "https://github.com/helionacon-ui/$r" gh-pages >/dev/null 2>&1; then
    git clone -q --depth 1 -b gh-pages "https://github.com/helionacon-ui/$r" "$TMP/$r"
  else
    git clone -q --depth 1 "https://github.com/helionacon-ui/$r" "$TMP/$r"
  fi
  mkdir -p "$A/web/$r"
  tar -C "$TMP/$r" --exclude=./.git --exclude=./.github -cf - . | tar -C "$A/web/$r" -xf -
done

echo "== gate.json"
curl -fsSL --retry 3 https://helionacon-ui.github.io/jeralab/gate.json -o "$A/gate.json"
python3 -c "import json,sys; g=json.load(open(sys.argv[1])); assert 'llave' in g and g['hashes']; print('periodo', g['period'])" "$A/gate.json"

echo "== MathJax 3"
( cd "$TMP" && npm pack mathjax@3 --silent >/dev/null && tar xzf mathjax-*.tgz )
mkdir -p "$A/mathjax" && cp -r "$TMP/package/es5" "$A/mathjax/es5"

echo "== Total"
du -sh "$A"/* | sort -h
echo "Archivos: $(find "$A" -type f | wc -l)"
