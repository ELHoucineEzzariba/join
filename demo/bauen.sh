#!/bin/sh
# Baut die Demo in den angegebenen Ordner (Standard: dist).
set -e
cd "$(dirname "$0")/.."
ziel="${1:-dist}"
mkdir -p "$ziel"
cp -R assets scripts styles style.css script.js demo/demo.js demo/demo.css "$ziel/"
for seite in add_task contacts header_sidebar help index log_in sign_up summary; do
  awk '!fertig && /<head>/ { print; print "    <meta name=\"robots\" content=\"noindex\" /><script src=\"demo.js\"></script><link rel=\"stylesheet\" href=\"demo.css\" />"; fertig = 1; next } { print }' "$seite.html" > "$ziel/$seite.html"
done
cat > "$ziel/_redirects" <<'R'
/legal_notice https://ezzariba.com/impressum 302
/legal_notice.html https://ezzariba.com/impressum 302
/privacy_policy https://ezzariba.com/datenschutz 302
/privacy_policy.html https://ezzariba.com/datenschutz 302
R
# Sperrt jede Verbindung nach außen, auch die zur echten Datenbank.
cat > "$ziel/_headers" <<'H'
/*
  Content-Security-Policy: connect-src 'self'
H
