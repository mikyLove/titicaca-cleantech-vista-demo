#!/bin/bash
# Deploy demo de Titicaca CleanTech - versión visual

# Variables de proyecto (ajusta según sea necesario)
LOCAL_DIR="$HOME/Documentos/titicaca-cleantech-vista"
GITHUB_USER="mikyLove"
GITHUB_REPO="titicaca-cleantech-vista-demo"
VERCEL_PROJECT_NAME="titicaca-cleantech-vista-demo"
VERCEL_TOKEN="" # opcional si CLI ya logueado; puede leerse desde env VAR

set -euo pipefail

echo "Entrando en directorio: $LOCAL_DIR"
cd "$LOCAL_DIR" || { echo "No se pudo entrar en $LOCAL_DIR"; exit 1; }

echo "Instalando dependencias..."
npm install

echo "Construyendo la aplicación..."
npm run build

if [ ! -d .git ]; then
	echo "Inicializando git..."
	git init
	git branch -M main
fi

echo "Añadiendo y comiteando cambios..."
git add . || true
git commit -m "feat: demo visual con login invitado y reportes locales" || true

echo "Creando/actualizando repositorio en GitHub (si corresponde)..."
if command -v gh >/dev/null 2>&1; then
	gh repo create "$GITHUB_USER/$GITHUB_REPO" --public --source=. --remote=origin --push || echo "gh create falló (quizá ya existe), continuando..."
else
	echo "gh CLI no encontrada: instala GitHub CLI para crear el repo automáticamente (opcional)."
fi

# Asegurar jq
if ! command -v jq >/dev/null 2>&1; then
	echo "jq no encontrado. Intentando instalar (requiere apt)..."
	if command -v apt >/dev/null 2>&1; then
		sudo apt update && sudo apt install -y jq || echo "Instalación de jq fallida; continua y asegúrate manualmente de tener jq para parsear JSON." 
	else
		echo "No hay gestor 'apt' disponible; instala 'jq' manualmente si quieres salida parseada." 
	fi
fi

# Verificar Vercel CLI
if ! command -v vercel >/dev/null 2>&1; then
	echo "Vercel CLI no encontrada. Instalando globalmente..."
	npm install -g vercel
fi

echo "Iniciando sesión en Vercel (si no estás autenticado te pedirá interactuar)..."
if [ -n "$VERCEL_TOKEN" ]; then
	echo "Usando token VERCEL_TOKEN para login no interactivo"
	VERCEL_TOKEN="$VERCEL_TOKEN" vercel login --token "$VERCEL_TOKEN" || echo "Login con token falló; intenta 'vercel login' manualmente"
else
	echo "Si no estás logueado, se abrirá el flujo interactivo de vercel login."
	vercel login || echo "Puedes omitir si ya estás logueado"
fi

echo "Desplegando en Vercel (producción)..."
# Nota: --yes hace confirmación no interactiva; --json hace salida en JSON (requiere jq para parsear)
DEPLOY_JSON="$(vercel --prod --yes --name "$VERCEL_PROJECT_NAME" --json 2>/dev/null || vercel --prod --yes --name "$VERCEL_PROJECT_NAME" 2>/dev/null || true)"

if command -v jq >/dev/null 2>&1 && [ -n "$DEPLOY_JSON" ]; then
	DEPLOY_URL="$(echo "$DEPLOY_JSON" | jq -r '.url // .short_url // empty')"
else
	echo "No se obtuvo JSON de Vercel; intenta revisar salida manual o desplegar desde UI."
	DEPLOY_URL=""
fi

echo "-------------------------------------"
echo "Repositorio GitHub: https://github.com/$GITHUB_USER/$GITHUB_REPO"
if [ -n "$DEPLOY_URL" ]; then
	echo "URL pública Vercel: https://$DEPLOY_URL"
else
	echo "URL pública Vercel: (no detectada automáticamente). Revisa salida de 'vercel' o despliega manualmente."
fi
echo "-------------------------------------"
echo "Pruebas recomendadas (abrir la URL y verificar):"
echo "- Entrar como Invitado"
echo "- Crear reporte con/sin imagen (JPEG/PNG/WebP <= 2MB)"
echo "- Editar y eliminar reportes"
echo "- Logout y navegar por todos los botones"
echo "¡Demo lista para revisión docente!"

