# 📧 Guía Completa: Cómo Obtener las Credenciales de EmailJS

## 🎯 Paso 1: Crear una Cuenta en EmailJS

1. Ve a: **https://www.emailjs.com/**
2. Haz clic en **"Sign Up"** (Registrarse)
3. Completa el formulario con:
   - Tu email (puedes usar: jhon0209999@gmail.com)
   - Una contraseña segura
   - Confirma tu email cuando recibas el mensaje

---

## 🔑 Paso 2: Obtener el PUBLIC KEY (Clave Pública)

1. Una vez dentro de tu cuenta, ve a la sección **"Account"** o **"Settings"**
2. Busca la sección **"API Keys"** o **"Keys"**
3. Verás algo como: `YOUR_PUBLIC_KEY` o un código largo
4. **Copia ese código** - Este es tu `EMAILJS_PUBLIC_KEY`

**Ejemplo:** `user_abcdefghijklmnop123456`

---

## 📧 Paso 3: Crear un Service (Servicio) y obtener SERVICE ID

1. En el menú lateral, haz clic en **"Email Services"** o **"Services"**
2. Haz clic en **"Add New Service"** o **"Crear Nuevo Servicio"**
3. Selecciona tu proveedor de email:
   - **Gmail** (si usas Gmail)
   - **Outlook** (si usas Outlook/Hotmail)
   - **Otro** según tu proveedor

4. **Para Gmail:**
   - Conecta tu cuenta de Gmail
   - Autoriza a EmailJS a usar tu cuenta
   - Se creará el servicio automáticamente

5. **Una vez creado**, verás el **Service ID** (Ejemplo: `service_gmail123`)
6. **Copia ese ID** - Este es tu `EMAILJS_SERVICE_ID`

---

## 📝 Paso 4: Crear un Template (Plantilla) y obtener TEMPLATE ID

1. En el menú lateral, haz clic en **"Email Templates"** o **"Templates"**
2. Haz clic en **"Create New Template"** o **"Crear Nueva Plantilla"**

3. **Configura la plantilla así:**

   **Subject (Asunto):**
   ```
   📍 Nueva Ubicación Recibida
   ```

   **Content (Contenido - usa este código HTML):**
   ```html
   <h2>📍 Nueva Ubicación Recibida</h2>
   
   <p><strong>Coordenadas:</strong></p>
   <ul>
     <li>Latitud: {{latitude}}</li>
     <li>Longitud: {{longitude}}</li>
   </ul>
   
   <p><strong>Precisión:</strong> {{accuracy}} metros</p>
   <p><strong>Dirección:</strong> {{address}}</p>
   <p><strong>Fecha y Hora:</strong> {{timestamp}}</p>
   
   <p><a href="{{map_url}}">🗺️ Ver en Google Maps</a></p>
   ```

4. **Configura los campos:**
   - **To Email (Email Destinatario):** `{{to_email}}`
   - **From Name (Nombre Remitente):** `{{from_name}}`
   - **Reply To (Responder a):** (opcional)

5. Haz clic en **"Save"** (Guardar)

6. **Copia el Template ID** que aparece (Ejemplo: `template_abc123`)
   - Este es tu `EMAILJS_TEMPLATE_ID`

---

## ✅ Paso 5: Configurar en tu Código

Ahora edita el archivo `script.js` y reemplaza estos valores:

```javascript
// Configuración de EmailJS
const EMAILJS_SERVICE_ID = 'service_XXXXXX';        // Pega tu Service ID aquí
const EMAILJS_TEMPLATE_ID = 'template_XXXXXX';      // Pega tu Template ID aquí
const EMAILJS_PUBLIC_KEY = 'user_XXXXXXXXX';        // Pega tu Public Key aquí
```

---

## 🔍 Dónde Encontrar Cada Dato (Resumen Visual)

```
┌─────────────────────────────────────┐
│  EMAILJS Dashboard                  │
├─────────────────────────────────────┤
│                                     │
│  Account → API Keys                 │
│    └─ PUBLIC KEY                    │
│                                     │
│  Email Services → Tu Servicio      │
│    └─ SERVICE ID                    │
│                                     │
│  Email Templates → Tu Plantilla    │
│    └─ TEMPLATE ID                   │
│                                     │
└─────────────────────────────────────┘
```

---

## 🆓 Límites de la Cuenta Gratuita

- **200 emails/mes** - Suficiente para pruebas y uso personal
- Para más emails, necesitarías un plan de pago

---

## 🧪 Probar la Configuración

1. Abre `index.html` en tu navegador
2. Haz clic en "Compartir Ubicación"
3. Permite el acceso a ubicación
4. Haz clic en "Enviar por Email"
5. Revisa tu bandeja de entrada (jhon0209999@gmail.com)

---

## ❓ Problemas Comunes

### "Error al enviar por email"
- ✅ Verifica que todos los IDs estén correctos
- ✅ Asegúrate de que el servicio de email esté conectado
- ✅ Revisa que la plantilla tenga las variables correctas

### "No recibo los emails"
- ✅ Revisa la carpeta de spam
- ✅ Verifica que el "To Email" en la plantilla sea `{{to_email}}`
- ✅ Prueba enviando a ti mismo primero

### "No puedo conectar Gmail"
- ✅ Usa la autenticación OAuth2
- ✅ Asegúrate de usar una contraseña de aplicación si es necesario
- ✅ Intenta con otro proveedor de email

---

## 📞 Soporte

Si tienes problemas:
- Documentación oficial: https://www.emailjs.com/docs/
- Soporte: support@emailjs.com

---

**¡Listo!** Una vez configurado, recibirás automáticamente las ubicaciones por email cuando alguien use tu página web.

