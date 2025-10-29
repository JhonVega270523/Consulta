// Configuración de EmailJS
const EMAILJS_SERVICE_ID = 'service_nehk83e'; // Service ID de EmailJS
const EMAILJS_TEMPLATE_ID = 'template_nz4lkrj'; // Template ID de EmailJS
const EMAILJS_PUBLIC_KEY = 'tADeePmT2AHpG-pgA'; // Public Key de EmailJS

// Tu información de contacto
const YOUR_EMAIL = 'jhon020999@gmail.com'; // Cambia esto por tu email
const YOUR_WHATSAPP = '3003024889'; // Cambia esto por tu número de WhatsApp (solo números)

// Inicializar EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// Variables globales
let currentLocation = null;

// Elementos del DOM
const statusElement = document.getElementById('status');
const locationInfoElement = document.getElementById('locationInfo');
const sendOptionsElement = document.getElementById('sendOptions');
const getLocationBtn = document.getElementById('getLocationBtn');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');

// Elementos de información de ubicación
const latitudeElement = document.getElementById('latitude');
const longitudeElement = document.getElementById('longitude');
const accuracyElement = document.getElementById('accuracy');
const addressElement = document.getElementById('address');
const timestampElement = document.getElementById('timestamp');

// Función para actualizar el estado
function updateStatus(message, isError = false) {
    statusElement.innerHTML = `<p class="${isError ? 'error' : 'success'}">${message}</p>`;
}

// Función para obtener la ubicación
async function getCurrentLocation() {
    updateStatus('Obteniendo ubicación...', false);
    
    if (!navigator.geolocation) {
        updateStatus('❌ La geolocalización no es compatible con este navegador', true);
        return;
    }

    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
    };

    try {
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, options);
        });

        currentLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toLocaleString('es-ES')
        };

        // Obtener dirección usando geocodificación inversa
        await getAddressFromCoordinates(currentLocation.latitude, currentLocation.longitude);
        
        displayLocationInfo();
        updateStatus('✅ Ubicación obtenida correctamente', false);
        
    } catch (error) {
        let errorMessage = '❌ Error al obtener la ubicación: ';
        
        switch (error.code) {
            case error.PERMISSION_DENIED:
                errorMessage += 'Permiso denegado por el usuario';
                break;
            case error.POSITION_UNAVAILABLE:
                errorMessage += 'Ubicación no disponible';
                break;
            case error.TIMEOUT:
                errorMessage += 'Tiempo de espera agotado';
                break;
            default:
                errorMessage += error.message;
                break;
        }
        
        updateStatus(errorMessage, true);
    }
}

// Función para obtener la dirección usando la API de geocodificación
async function getAddressFromCoordinates(lat, lng) {
    // Inicializar con valor por defecto
    currentLocation.address = 'Dirección no disponible';
    
    // Intentar con BigDataCloud
    try {
        const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=es`,
            { 
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            }
        );
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.localityInfo && data.localityInfo.administrative) {
            const admin = data.localityInfo.administrative;
            const address = `${admin[0].name || ''}, ${admin[1]?.name || ''}, ${admin[2]?.name || ''}`.replace(/^,\s*|,\s*$/g, '');
            currentLocation.address = address || 'Dirección no disponible';
            return;
        } else if (data.locality) {
            currentLocation.address = data.locality || 'Dirección no disponible';
            return;
        }
    } catch (error) {
        console.warn('Error con BigDataCloud, intentando alternativa...', error);
    }
    
    // Alternativa: usar coordenadas formateadas si falla la geocodificación
    if (currentLocation.address === 'Dirección no disponible') {
        currentLocation.address = `Coordenadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    }
}

// Función para mostrar la información de ubicación
function displayLocationInfo() {
    latitudeElement.textContent = currentLocation.latitude.toFixed(6);
    longitudeElement.textContent = currentLocation.longitude.toFixed(6);
    accuracyElement.textContent = Math.round(currentLocation.accuracy);
    addressElement.textContent = currentLocation.address;
    timestampElement.textContent = currentLocation.timestamp;
    
    locationInfoElement.style.display = 'block';
    sendOptionsElement.style.display = 'block';
}

// Función para enviar por email
async function sendByEmail() {
    if (!currentLocation) {
        updateStatus('❌ No hay ubicación para enviar', true);
        return;
    }

    updateStatus('Enviando por email...', false);

    const templateParams = {
        to_email: YOUR_EMAIL,
        from_name: 'Rastreador de Ubicación',
        latitude: String(currentLocation.latitude.toFixed(6)),
        longitude: String(currentLocation.longitude.toFixed(6)),
        accuracy: String(Math.round(currentLocation.accuracy)),
        address: currentLocation.address || 'Dirección no disponible',
        timestamp: currentLocation.timestamp,
        map_url: `https://www.google.com/maps?q=${currentLocation.latitude},${currentLocation.longitude}`
    };

    try {
        const response = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
        console.log('Email enviado exitosamente:', response);
        updateStatus('✅ Ubicación enviada por email correctamente', false);
    } catch (error) {
        console.error('Error completo al enviar email:', error);
        console.error('Detalles del error:', {
            status: error.status,
            text: error.text,
            serviceId: EMAILJS_SERVICE_ID,
            templateId: EMAILJS_TEMPLATE_ID
        });
        
        let errorMsg = '❌ Error al enviar por email. ';
        
        // Detectar error específico de Gmail API
        if (error.status === 412 && error.text && error.text.includes('insufficient authentication scopes')) {
            errorMsg += '🔐 Error de permisos de Gmail: Necesitas reconectar tu cuenta de Gmail en EmailJS con permisos completos. Ve a EmailJS → Email Services → Reconectar Gmail.';
        } else if (error.status === 412 && error.text && error.text.includes('Gmail_API')) {
            errorMsg += '🔐 Error de Gmail API: Tu servicio de Gmail necesita ser reconectado. Ve a EmailJS → Email Services → Busca tu servicio → Haz clic en "Reconnect" o "Reconectar"';
        } else if (error.status === 412) {
            errorMsg += 'Error 412: Verifica que la plantilla tenga todas las variables requeridas (to_email, from_name, latitude, longitude, accuracy, address, timestamp, map_url)';
        } else if (error.status === 400) {
            errorMsg += 'Error 400: Verifica las credenciales de EmailJS (Service ID, Template ID, Public Key)';
        } else if (error.status === 403) {
            errorMsg += 'Error 403: La Public Key no tiene permisos o está incorrecta';
        } else {
            errorMsg += `Error ${error.status || 'desconocido'}: ${error.text || 'Verifica la configuración de EmailJS'}`;
        }
        
        updateStatus(errorMsg, true);
    }
}

// Función para enviar por WhatsApp
function sendByWhatsApp() {
    if (!currentLocation) {
        updateStatus('❌ No hay ubicación para enviar', true);
        return;
    }

    const message = `📍 *Nueva ubicación recibida*

*Coordenadas:*
• Latitud: ${currentLocation.latitude.toFixed(6)}
• Longitud: ${currentLocation.longitude.toFixed(6)}
• Precisión: ${Math.round(currentLocation.accuracy)} metros

*Dirección:* ${currentLocation.address}

*Fecha y hora:* ${currentLocation.timestamp}

*Ver en mapa:* https://www.google.com/maps?q=${currentLocation.latitude},${currentLocation.longitude}`;

    const whatsappUrl = `https://wa.me/${YOUR_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    updateStatus('✅ Abriendo WhatsApp...', false);
}

// Event listeners
getLocationBtn.addEventListener('click', getCurrentLocation);
sendEmailBtn.addEventListener('click', sendByEmail);
sendWhatsAppBtn.addEventListener('click', sendByWhatsApp);

// Verificar si EmailJS está configurado
if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
    console.warn('⚠️ EmailJS no está configurado. Configura las credenciales en script.js');
}

// Verificar si la información de contacto está configurada
if (YOUR_EMAIL === 'tu-email@ejemplo.com' || YOUR_WHATSAPP === '1234567890') {
    console.warn('⚠️ Información de contacto no configurada. Configura tu email y WhatsApp en script.js');
}
