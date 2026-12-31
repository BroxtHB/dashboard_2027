# Mi 2027

Una sola página (`index.html`), sin compilación. Funciona al abrirla; con Supabase, tus datos te siguen a todos tus dispositivos.

## 1. Supabase
1. Crea un proyecto en supabase.com.
2. En **SQL Editor**, pega `supabase.sql` y pulsa **Run**.
3. Copia la **URL del proyecto** y la **clave publicable** (`sb_publishable_…` o `anon`). Nunca uses la secreta.

## 2. Vercel
1. Sube esta carpeta a un repositorio e impórtalo en Vercel, o ejecuta `npx vercel --prod` aquí dentro. Framework: **Other**.
2. En **Settings > Environment Variables** añade:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY`
3. Vuelve a desplegar para que las variables entren en vigor.

## 3. Entrar con tu correo
1. En Supabase, **Authentication > URL Configuration**: pon tu dirección de Vercel en **Site URL** y también en **Redirect URLs**.
2. Abre tu página, pulsa **Mis metas** y pide el enlace.
3. Cuando ya hayas entrado, desactiva los registros nuevos en la configuración de **Authentication** para que nadie más cree cuenta.

El correo de prueba de Supabase tiene un límite bajo de envíos. Si no llega, espera un poco o conecta tu propio SMTP.

## Cosas útiles
- `/?demo` abre el tablero con datos de ejemplo que no se guardan.
- Antes del 1 de enero de 2027 los contadores están en ensayo y ese día empiezan de cero. Metas, viajes y propósitos se conservan.
- Si editas lo mismo en dos dispositivos, gana el cambio más reciente.
