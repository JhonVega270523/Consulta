// Archivo de configuración para el Rastreador de Ubicación
// Copia este archivo y renómbralo a config.js para personalizar tu aplicación

const CONFIG = {
    // Configuración de EmailJS (opcional - para envío por email)
    emailjs: {
        serviceId: 'YOUR_SERVICE_ID',        // Tu Service ID de EmailJS
        templateId: 'YOUR_TEMPLATE_ID',      // Tu Template ID de EmailJS
        publicKey: 'YOUR_PUBLIC_KEY'         // Tu Public Key de EmailJS
    },
    
    // Tu información de contacto
    contact: {
        email: 'tu-email@ejemplo.com',       // Tu dirección de email
        whatsapp: '1234567890'               // Tu número de WhatsApp (solo números, sin + ni espacios)
    },
    
    // Configuración de geolocalización
    geolocation: {
        enableHighAccuracy: true,            // Usar alta precisión
        timeout: 10000,                      // Timeout en milisegundos (10 segundos)
        maximumAge: 0                        // No usar caché de ubicación
    },
    
    // Configuración de la interfaz
    ui: {
        language: 'es',                      // Idioma de la interfaz
        showAccuracy: true,                  // Mostrar precisión de la ubicación
        showAddress: true,                   // Mostrar dirección obtenida por geocodificación
        showTimestamp: true                  // Mostrar fecha y hora
    },
    
    // Configuración de privacidad
    privacy: {
        showPrivacyNotice: true,             // Mostrar aviso de privacidad
        requireExplicitConsent: true         // Requerir consentimiento explícito
    }
};

// Función para validar la configuración
function validateConfig() {
    const errors = [];
    
    // Validar EmailJS
    if (CONFIG.emailjs.serviceId === 'YOUR_SERVICE_ID') {
        errors.push('EmailJS Service ID no configurado');
    }
    if (CONFIG.emailjs.templateId === 'YOUR_TEMPLATE_ID') {
        errors.push('EmailJS Template ID no configurado');
    }
    if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
        errors.push('EmailJS Public Key no configurado');
    }
    
    // Validar información de contacto
    if (CONFIG.contact.email === 'tu-email@ejemplo.com') {
        errors.push('Email de contacto no configurado');
    }
    if (CONFIG.contact.whatsapp === '1234567890') {
        errors.push('Número de WhatsApp no configurado');
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(CONFIG.contact.email)) {
        errors.push('Formato de email inválido');
    }
    
    // Validar formato de WhatsApp
    const whatsappRegex = /^\d{10,15}$/;
    if (!whatsappRegex.test(CONFIG.contact.whatsapp)) {
        errors.push('Formato de WhatsApp inválido (debe ser solo números, 10-15 dígitos)');
    }
    
    return errors;
}

// Función para obtener la configuración validada
function getConfig() {
    const errors = validateConfig();
    if (errors.length > 0) {
        console.warn('⚠️ Errores de configuración:', errors);
    }
    return CONFIG;
}

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, validateConfig, getConfig };
}
