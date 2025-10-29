# 🔧 Solución al Error 412 de EmailJS

## ❌ Problema

El error **412 (Precondition Failed)** generalmente significa que las **variables en tu plantilla de EmailJS no coinciden** con los parámetros que estás enviando desde el código.

## ✅ Solución Paso a Paso

### 1. Verifica tu Plantilla en EmailJS

1. Ve a tu cuenta de EmailJS: https://www.emailjs.com/
2. Entra a **"Email Templates"** o **"Templates"**
3. Abre la plantilla con ID: `template_nz4lkrj`
4. Verifica que tenga **EXACTAMENTE** estas variables:

#### Variables Requeridas:

```
{{to_email}}
{{from_name}}
{{latitude}}
{{longitude}}
{{accuracy}}
{{address}}
{{timestamp}}
{{map_url}}
```

### 2. Configuración Correcta de la Plantilla

#### Subject (Asunto del Email):
```
📍 Nueva Ubicación Recibida
```

#### Content (Cuerpo del Email):
```html
<h2>📍 Nueva Ubicación Recibida</h2>

<p>Se ha compartido una ubicación contigo.</p>

<h3>Información de Ubicación:</h3>
<ul>
  <li><strong>Latitud:</strong> {{latitude}}</li>
  <li><strong>Longitud:</strong> {{longitude}}</li>
  <li><strong>Precisión:</strong> {{accuracy}} metros</li>
  <li><strong>Dirección:</strong> {{address}}</li>
  <li><strong>Fecha y Hora:</strong> {{timestamp}}</li>
</ul>

<p><a href="{{map_url}}">🗺️ Ver en Google Maps</a></p>

<p>Este mensaje fue enviado automáticamente por el Rastreador de Ubicación Web.</p>
```

### 3. Configuración del "To Email" Field

En la sección **"Settings"** o **"Configuración"** de tu plantilla:

- **To Email (Email Destinatario):** Debe ser `{{to_email}}`
- **From Name (Nombre Remitente):** `{{from_name}}`
- **Reply To (Responder a):** (Opcional - puedes dejarlo vacío)

### 4. Ejemplo Visual de Configuración Correcta

```
┌─────────────────────────────────────┐
│  Email Template Settings            │
├─────────────────────────────────────┤
│                                     │
│  Template Name: Ubicación           │
│  Subject: 📍 Nueva Ubicación...    │
│                                     │
│  To Email: {{to_email}}  ✅         │
│  From Name: {{from_name}}  ✅       │
│                                     │
│  Content:                           │
│  ... {{latitude}} ...              │
│  ... {{longitude}} ...             │
│  ... {{accuracy}} ...              │
│  ... {{address}} ...               │
│  ... {{timestamp}} ...             │
│  ... {{map_url}} ...               │
│                                     │
└─────────────────────────────────────┘
```

### 5. Errores Comunes

❌ **NO hagas esto:**
- Usar espacios en las variables: `{{ to_email }}` ❌
- Cambiar el nombre de las variables: `{{email}}` ❌ (debe ser `{{to_email}}`)
- Olvidar alguna variable requerida ❌
- Escribir mal el nombre: `{{to-email}}` ❌ (debe ser `{{to_email}}`)

✅ **Haz esto:**
- Usa exactamente los nombres: `{{to_email}}`, `{{latitude}}`, etc. ✅
- Sin espacios alrededor de las llaves ✅
- Todas las variables en minúsculas con guión bajo ✅

### 6. Verificar el Servicio de Email

1. Ve a **"Email Services"** o **"Services"**
2. Verifica que el servicio con ID `service_nehk83e` esté **activo y conectado**
3. Si es Gmail, asegúrate de que la conexión OAuth2 esté autorizada

### 7. Probar de Nuevo

1. **Guarda** la plantilla en EmailJS
2. **Recarga** la página HTML
3. **Obtén ubicación** nuevamente
4. **Envía por email**
5. Revisa la **consola del navegador** (F12) para ver mensajes de error más detallados

## 🔍 Verificación Adicional

Si después de verificar todo sigue fallando, revisa en la consola del navegador:

```javascript
// Deberías ver estos logs cuando todo está bien:
Email enviado exitosamente: {status: 200, text: "OK"}

// Si ves esto, hay un problema:
Error completo al enviar email: {...}
Detalles del error: {
  status: 412,
  text: "...",
  serviceId: "service_nehk83e",
  templateId: "template_nz4lkrj"
}
```

## 📧 Variables que el Código Envía

El código envía exactamente estos parámetros:

```javascript
{
  to_email: "jhon020999@gmail.com",
  from_name: "Rastreador de Ubicación",
  latitude: "4.672717",
  longitude: "-74.052403",
  accuracy: "377702",
  address: "Dirección o coordenadas",
  timestamp: "29/10/2025, 14:12:43",
  map_url: "https://www.google.com/maps?q=4.672717,-74.052403"
}
```

**Asegúrate de que tu plantilla use EXACTAMENTE estos nombres de variables.**

## 🆘 Si Aún No Funciona

1. **Crea una plantilla nueva** desde cero siguiendo los pasos anteriores
2. **Actualiza el TEMPLATE_ID** en `script.js` con el nuevo ID
3. **Prueba con una plantilla más simple** primero (solo con `{{to_email}}` y `{{latitude}}`)

---

**💡 Tip:** El código ahora muestra mensajes de error más detallados. Revisa la consola del navegador (F12) después de intentar enviar un email para ver exactamente qué está fallando.

