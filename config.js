/* Nubeltia · cuentas en la nube (Firebase)

   Mientras esto sea null, cada cuenta se guarda solo en el teléfono o computadora donde se creó.
   Para que las cuentas funcionen en cualquier dispositivo (y para entrar con Google o Facebook y
   recuperar la contraseña por correo), pega aquí la configuración de tu app web de Firebase:
   Consola de Firebase → Configuración del proyecto → Tus apps → App web → Configuración del SDK → Config.

   Esta configuración es pública por diseño (no es una contraseña); lo que protege los datos son las
   reglas de Firestore (archivo firestore.rules de este repositorio).

   Ejemplo:
   window.NB_FIREBASE = {
     apiKey: "AIza...",
     authDomain: "tu-proyecto.firebaseapp.com",
     projectId: "tu-proyecto",
     appId: "1:1234567890:web:abc123"
   };
*/
window.NB_FIREBASE = {
  apiKey: "AIzaSyCvBTtGhVBYG2yafInCsNbpMEWbbXUGf4A",
  authDomain: "nubeltia.firebaseapp.com",
  projectId: "nubeltia",
  storageBucket: "nubeltia.firebasestorage.app",
  messagingSenderId: "853167924383",
  appId: "1:853167924383:web:0e775412cf796d4dbcaeaa"
};

/* Silencio temporal: pon una fecha ('AAAA-MM-DD') y Nubeltia no hará ningún sonido (efectos, sonidos de meditación
   ni voz) hasta ese día; null = sonido normal. Ejemplo: window.NB_MUTE_UNTIL = '2026-12-01'; */
window.NB_MUTE_UNTIL = null;

/* Facebook en celulares: Nubeltia abre Facebook y recibe la respuesta ella misma (identificador público de la app de Meta). */
window.NB_FACEBOOK_APP_ID = '1499474872072090';
