# 📍 Rastreador de Ubicación Web

Una página web que captura la ubicación GPS del dispositivo y la envía por email o WhatsApp al propietario.

## 🚀 Características

- **Captura de ubicación GPS** con alta precisión
- **Geocodificación inversa** para obtener la dirección
- **Envío por email** usando EmailJS
- **Envío por WhatsApp** con enlace directo
- **Interfaz moderna y responsive**
- **Protección de privacidad** con notificaciones claras

## 📋 Requisitos

- Navegador web moderno con soporte para geolocalización
- Cuenta de EmailJS (para envío por email)
- Número de WhatsApp (para envío por WhatsApp)

## ⚙️ Configuración

### 1. Configurar EmailJS (Opcional - para envío por email)

1. Ve a [EmailJS](https://www.emailjs.com/) y crea una cuenta gratuita
2. Crea un nuevo servicio (Gmail, Outlook, etc.)
3. Crea una plantilla de email con las siguientes variables:
   - `{{to_email}}` - Email del destinatario
   - `{{from_name}}` - Nombre del remitente
   - `{{latitude}}` - Latitud
   - `{{longitude}}` - Longitud
   - `{{accuracy}}` - Precisión en metros
   - `{{address}}` - Dirección
   - `{{timestamp}}` - Fecha y hora
   - `{{map_url}}` - Enlace a Google Maps

4. Obtén tu Service ID, Template ID y Public Key

### 2. Configurar la información de contacto

Edita el archivo `script.js` y actualiza las siguientes variables:

```javascript
// Configuración de EmailJS
const EMAILJS_SERVICE_ID = 'tu_service_id_aqui';
const EMAILJS_TEMPLATE_ID = 'tu_template_id_aqui';
const EMAILJS_PUBLIC_KEY = 'tu_public_key_aqui';

// Tu información de contacto
const YOUR_EMAIL = 'tu-email@ejemplo.com';
const YOUR_WHATSAPP = '1234567890'; // Solo números, sin + ni espacios
```

## 🎯 Uso

1. Abre `index.html` en un navegador web
2. Haz clic en "Compartir Ubicación"
3. Permite el acceso a la ubicación cuando el navegador lo solicite
4. Selecciona cómo quieres enviar la ubicación:
   - **Email**: Se enviará automáticamente a tu correo
   - **WhatsApp**: Se abrirá WhatsApp con un mensaje pre-escrito

## 📱 Funcionamiento

### Captura de Ubicación
- Utiliza la API de Geolocalización del navegador
- Solicita alta precisión para obtener la mejor ubicación posible
- Maneja errores comunes (permisos denegados, timeout, etc.)

### Geocodificación
- Usa la API gratuita de BigDataCloud para obtener la dirección
- Convierte coordenadas GPS en dirección legible
- Funciona en español

### Envío de Datos
- **Email**: Usa EmailJS para envío automático sin servidor
- **WhatsApp**: Genera enlace directo con mensaje pre-escrito

## 🔒 Privacidad y Seguridad

- La ubicación solo se comparte cuando el usuario lo autoriza explícitamente
- No se almacena información en servidores externos
- El usuario tiene control total sobre cuándo y cómo compartir su ubicación
- Se incluyen notificaciones claras sobre el uso de la ubicación

## 🌐 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (versiones modernas)
- ✅ Dispositivos móviles (iOS/Android)
- ✅ Tablets y computadoras de escritorio
- ❌ Navegadores muy antiguos sin soporte para geolocalización

## 🛠️ Personalización

### Cambiar el diseño
Edita `styles.css` para modificar:
- Colores y gradientes
- Tipografías
- Espaciados y tamaños
- Animaciones

### Modificar el comportamiento
Edita `script.js` para:
- Cambiar el tiempo de timeout de geolocalización
- Modificar el mensaje de WhatsApp
- Ajustar la plantilla de email
- Agregar nuevas funcionalidades

## 📞 Soporte

Si tienes problemas:

1. **Ubicación no se obtiene**: Verifica que el navegador tenga permisos de ubicación
2. **Email no se envía**: Revisa la configuración de EmailJS
3. **WhatsApp no abre**: Verifica que el número esté en formato correcto (solo números)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**⚠️ Uso responsable**: Esta herramienta debe usarse solo con el consentimiento explícito de las personas cuya ubicación se está capturando. Respeta la privacidad y las leyes locales sobre geolocalización.
