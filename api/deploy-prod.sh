#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if ! command -v zip >/dev/null 2>&1; then
  echo "Erro: o comando 'zip' não está instalado." >&2
  echo "Instale com: sudo apt update && sudo apt install -y zip   (Debian/Ubuntu/WSL)" >&2
  exit 1
fi

KEY_FILE="$SCRIPT_DIR/../keys/key-aws-bento-ecm.pem"
REMOTE="ubuntu@ec2-52-201-114-136.compute-1.amazonaws.com:/home/ubuntu"

echo "Empacotando o sistema..."
npm run build

if [[ ! -d build ]]; then
  echo "Erro: a pasta build/ não existe após npm run build. Não é possível gerar o arquivo compactado." >&2
  exit 1
fi

ARCHIVE="build.zip"
echo "Compactando a pasta build ($ARCHIVE)..."
rm -f "$ARCHIVE"
zip -rq "$ARCHIVE" build

if [[ ! -f "$ARCHIVE" ]]; then
  echo "Erro: $ARCHIVE não foi criado." >&2
  exit 1
fi

if [[ ! -f "$KEY_FILE" ]]; then
  echo "Erro: chave SSH não encontrada em $KEY_FILE" >&2
  exit 1
fi

echo "Enviando $ARCHIVE para o ambiente de produção..."
scp -q -i "$KEY_FILE" "$SCRIPT_DIR/$ARCHIVE" "$REMOTE"

echo "Finalizado."
