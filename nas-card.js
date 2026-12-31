// NAS Card v2.2.0 – Hochformat / Touch / Kiosk — AGPL-3.0-only — BeGiBue
const NAS_CARD_VERSION="2.2.0";
const EMBEDDED_IMAGE_URL="data:image/webp;base64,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";
// Languages: the base language counts ("pt-BR" uses "pt"); English for all others.
const NAS_I18N={
  "en": {
    "l_device_id": "NAS (Synology DSM integration)",
    "l_hidden_devices": "Hide volumes and drives",
    "l_title": "Title",
    "l_subtitle": "Subtitle",
    "l_show_image": "Show device image",
    "l_image_mode": "Device image display",
    "l_layout": "Layout",
    "l_image_url": "Custom device image (URL, optional)",
    "l_scale": "Size (kiosk: 1.2 – 1.5)",
    "l_show_reboot": "Show \"Reboot\"",
    "l_show_shutdown": "Show \"Shut down\"",
    "l_confirm_actions": "Confirm reboot/shutdown",
    "l_temperature": "Temperature",
    "l_cpu": "CPU usage",
    "l_memory": "Memory usage / RAM",
    "l_security": "Security status",
    "l_inbound": "Inbound / download",
    "l_outbound": "Outbound / upload",
    "l_volume_percent": "Volume used (%)",
    "l_volume_used": "Used space",
    "l_status": "Status",
    "l_lifetime": "Below minimum remaining life",
    "l_sectors": "Bad sectors exceeded",
    "l_update": "Update entity",
    "l_reboot": "Reboot",
    "l_last_start": "Last boot",
    "l_shutdown": "Shut down",
    "o_background": "Large in background",
    "o_inline": "Next to title",
    "o_auto": "Automatic (wide from 480 px)",
    "o_wide": "Always wide",
    "o_compact": "Always compact",
    "s_general": "General",
    "s_actions": "Actions",
    "s_manual": "Assign entities manually (other NAS)",
    "s_system": "System",
    "s_network": "Network",
    "s_volume": "Volume",
    "s_drive": "Drive",
    "s_update": "Update",
    "h_device_id": "The card finds all volumes and drives of this NAS.",
    "h_hidden_devices": "Only applies when a NAS is selected above.",
    "h_image_url": "Empty = built-in DS720+ default image.",
    "temperature": "Temperature",
    "lifetime": "Lifetime",
    "sectors": "Sectors",
    "security": "Security",
    "version": "Version",
    "download": "Download",
    "upload": "Upload",
    "used_small": "used",
    "used": "Used",
    "free": "Free",
    "total": "Total",
    "last_start": "Last boot",
    "restart": "Reboot",
    "restart_sub": "Reboot NAS",
    "shutdown": "Shut down",
    "shutdown_sub": "Turn off NAS",
    "tap_again": "Tap again",
    "to_confirm": "to confirm",
    "sent": "Sent",
    "no_nas": "No NAS data yet. Select your NAS in the card settings or assign the entities manually.",
    "description": "NAS card with a glass look, optimized for iPhone, iPad and portrait kiosk."
  },
  "de": {
    "l_device_id": "NAS (Integration Synology DSM)",
    "l_hidden_devices": "Volumes und Laufwerke ausblenden",
    "l_title": "Titel",
    "l_subtitle": "Untertitel",
    "l_show_image": "Gerätebild anzeigen",
    "l_image_mode": "Gerätebild-Darstellung",
    "l_layout": "Layout",
    "l_image_url": "Eigenes Gerätebild (URL, optional)",
    "l_scale": "Größe (Kiosk: 1,2 – 1,5)",
    "l_show_reboot": "„Neustart“ anzeigen",
    "l_show_shutdown": "„Herunterfahren“ anzeigen",
    "l_confirm_actions": "Neustart/Herunterfahren bestätigen lassen",
    "l_temperature": "Temperatur",
    "l_cpu": "CPU-Auslastung",
    "l_memory": "Speichernutzung / RAM",
    "l_security": "Sicherheitsstatus",
    "l_inbound": "Inbound / Download",
    "l_outbound": "Outbound / Upload",
    "l_volume_percent": "Verwendetes Volumen (%)",
    "l_volume_used": "Belegter Speicherplatz",
    "l_status": "Status",
    "l_lifetime": "Mindestrestlebensdauer unterschritten",
    "l_sectors": "Fehlerhafte Sektoren überschritten",
    "l_update": "Update-Entität",
    "l_reboot": "Neustart",
    "l_last_start": "Letzter Start",
    "l_shutdown": "Herunterfahren",
    "o_background": "Groß im Hintergrund",
    "o_inline": "Neben dem Titel",
    "o_auto": "Automatisch (breit ab 480 px)",
    "o_wide": "Immer breit",
    "o_compact": "Immer kompakt",
    "s_general": "Allgemein",
    "s_actions": "Aktionen",
    "s_manual": "Entitäten von Hand zuordnen (andere NAS)",
    "s_system": "System",
    "s_network": "Netzwerk",
    "s_volume": "Volume",
    "s_drive": "Laufwerk",
    "s_update": "Update",
    "h_device_id": "Die Karte findet alle Volumes und Laufwerke dieses NAS.",
    "h_hidden_devices": "Wirkt nur, wenn oben ein NAS ausgewählt ist.",
    "h_image_url": "Leer = eingebettetes DS720+-Standardbild.",
    "temperature": "Temperatur",
    "lifetime": "Lebensdauer",
    "sectors": "Sektoren",
    "security": "Sicherheit",
    "version": "Version",
    "download": "Download",
    "upload": "Upload",
    "used_small": "belegt",
    "used": "Belegt",
    "free": "Frei",
    "total": "Gesamt",
    "last_start": "Letzter Start",
    "restart": "Neustart",
    "restart_sub": "NAS neu starten",
    "shutdown": "Herunterfahren",
    "shutdown_sub": "NAS ausschalten",
    "tap_again": "Nochmal tippen",
    "to_confirm": "zum Bestätigen",
    "sent": "Gesendet",
    "no_nas": "Noch keine NAS-Daten. Wähle in den Einstellungen der Karte dein NAS aus oder ordne die Entitäten von Hand zu.",
    "description": "NAS-Card im Glas-Look, optimiert für iPhone, iPad und Hochformat-Kiosk."
  },
  "es": {
    "l_device_id": "NAS (integración Synology DSM)",
    "l_hidden_devices": "Ocultar volúmenes y unidades",
    "l_title": "Título",
    "l_subtitle": "Subtítulo",
    "l_show_image": "Mostrar imagen del dispositivo",
    "l_image_mode": "Presentación de la imagen",
    "l_layout": "Diseño",
    "l_image_url": "Imagen propia del dispositivo (URL, opcional)",
    "l_scale": "Tamaño (quiosco: 1,2 – 1,5)",
    "l_show_reboot": "Mostrar «Reiniciar»",
    "l_show_shutdown": "Mostrar «Apagar»",
    "l_confirm_actions": "Pedir confirmación para reiniciar/apagar",
    "l_temperature": "Temperatura",
    "l_cpu": "Uso de CPU",
    "l_memory": "Uso de memoria / RAM",
    "l_security": "Estado de seguridad",
    "l_inbound": "Entrada / descarga",
    "l_outbound": "Salida / subida",
    "l_volume_percent": "Volumen utilizado (%)",
    "l_volume_used": "Espacio utilizado",
    "l_status": "Estado",
    "l_lifetime": "Por debajo de la vida útil mínima",
    "l_sectors": "Límite de sectores defectuosos superado",
    "l_update": "Entidad de actualización",
    "l_reboot": "Reiniciar",
    "l_last_start": "Último arranque",
    "l_shutdown": "Apagar",
    "o_background": "Grande en el fondo",
    "o_inline": "Junto al título",
    "o_auto": "Automático (ancho a partir de 480 px)",
    "o_wide": "Siempre ancho",
    "o_compact": "Siempre compacto",
    "s_general": "General",
    "s_actions": "Acciones",
    "s_manual": "Asignar entidades manualmente (otros NAS)",
    "s_system": "Sistema",
    "s_network": "Red",
    "s_volume": "Volumen",
    "s_drive": "Unidad",
    "s_update": "Actualización",
    "h_device_id": "La tarjeta encuentra todos los volúmenes y unidades de este NAS.",
    "h_hidden_devices": "Solo se aplica si arriba hay un NAS seleccionado.",
    "h_image_url": "Vacío = imagen estándar DS720+ integrada.",
    "temperature": "Temperatura",
    "lifetime": "Vida útil",
    "sectors": "Sectores",
    "security": "Seguridad",
    "version": "Versión",
    "download": "Descarga",
    "upload": "Subida",
    "used_small": "utilizado",
    "used": "Utilizado",
    "free": "Libre",
    "total": "Total",
    "last_start": "Último arranque",
    "restart": "Reiniciar",
    "restart_sub": "Reiniciar el NAS",
    "shutdown": "Apagar",
    "shutdown_sub": "Apagar el NAS",
    "tap_again": "Toca otra vez",
    "to_confirm": "para confirmar",
    "sent": "Enviado",
    "no_nas": "Aún no hay datos del NAS. Selecciona tu NAS en los ajustes de la tarjeta o asigna las entidades manualmente.",
    "description": "Tarjeta NAS con aspecto de cristal, optimizada para iPhone, iPad y quiosco vertical."
  },
  "fr": {
    "l_device_id": "NAS (intégration Synology DSM)",
    "l_hidden_devices": "Masquer des volumes et des disques",
    "l_title": "Titre",
    "l_subtitle": "Sous-titre",
    "l_show_image": "Afficher l’image de l’appareil",
    "l_image_mode": "Présentation de l’image",
    "l_layout": "Disposition",
    "l_image_url": "Image personnalisée de l’appareil (URL, facultatif)",
    "l_scale": "Taille (kiosque : 1,2 – 1,5)",
    "l_show_reboot": "Afficher « Redémarrer »",
    "l_show_shutdown": "Afficher « Éteindre »",
    "l_confirm_actions": "Demander confirmation avant redémarrage/arrêt",
    "l_temperature": "Température",
    "l_cpu": "Utilisation du processeur",
    "l_memory": "Utilisation de la mémoire / RAM",
    "l_security": "État de sécurité",
    "l_inbound": "Entrant / réception",
    "l_outbound": "Sortant / envoi",
    "l_volume_percent": "Volume utilisé (%)",
    "l_volume_used": "Espace utilisé",
    "l_status": "État",
    "l_lifetime": "Durée de vie restante sous le minimum",
    "l_sectors": "Limite de secteurs défectueux dépassée",
    "l_update": "Entité de mise à jour",
    "l_reboot": "Redémarrer",
    "l_last_start": "Dernier démarrage",
    "l_shutdown": "Éteindre",
    "o_background": "Grande en arrière-plan",
    "o_inline": "À côté du titre",
    "o_auto": "Automatique (large à partir de 480 px)",
    "o_wide": "Toujours large",
    "o_compact": "Toujours compacte",
    "s_general": "Général",
    "s_actions": "Actions",
    "s_manual": "Attribuer les entités manuellement (autres NAS)",
    "s_system": "Système",
    "s_network": "Réseau",
    "s_volume": "Volume",
    "s_drive": "Disque",
    "s_update": "Mise à jour",
    "h_device_id": "La carte trouve tous les volumes et disques de ce NAS.",
    "h_hidden_devices": "Ne s’applique que si un NAS est sélectionné ci-dessus.",
    "h_image_url": "Vide = image DS720+ intégrée par défaut.",
    "temperature": "Température",
    "lifetime": "Durée de vie",
    "sectors": "Secteurs",
    "security": "Sécurité",
    "version": "Version",
    "download": "Réception",
    "upload": "Envoi",
    "used_small": "utilisé",
    "used": "Utilisé",
    "free": "Libre",
    "total": "Total",
    "last_start": "Dernier démarrage",
    "restart": "Redémarrer",
    "restart_sub": "Redémarrer le NAS",
    "shutdown": "Éteindre",
    "shutdown_sub": "Éteindre le NAS",
    "tap_again": "Touchez encore",
    "to_confirm": "pour confirmer",
    "sent": "Envoyé",
    "no_nas": "Pas encore de données du NAS. Sélectionnez votre NAS dans les paramètres de la carte ou attribuez les entités manuellement.",
    "description": "Carte NAS à l’aspect verre, optimisée pour iPhone, iPad et kiosque en mode portrait."
  },
  "it": {
    "l_device_id": "NAS (integrazione Synology DSM)",
    "l_hidden_devices": "Nascondi volumi e unità",
    "l_title": "Titolo",
    "l_subtitle": "Sottotitolo",
    "l_show_image": "Mostra immagine del dispositivo",
    "l_image_mode": "Aspetto dell’immagine",
    "l_layout": "Layout",
    "l_image_url": "Immagine personalizzata del dispositivo (URL, facoltativa)",
    "l_scale": "Dimensione (chiosco: 1,2 – 1,5)",
    "l_show_reboot": "Mostra «Riavvia»",
    "l_show_shutdown": "Mostra «Spegni»",
    "l_confirm_actions": "Chiedi conferma per riavvio/spegnimento",
    "l_temperature": "Temperatura",
    "l_cpu": "Utilizzo CPU",
    "l_memory": "Utilizzo memoria / RAM",
    "l_security": "Stato di sicurezza",
    "l_inbound": "In entrata / download",
    "l_outbound": "In uscita / upload",
    "l_volume_percent": "Volume utilizzato (%)",
    "l_volume_used": "Spazio utilizzato",
    "l_status": "Stato",
    "l_lifetime": "Sotto la vita utile residua minima",
    "l_sectors": "Limite di settori danneggiati superato",
    "l_update": "Entità di aggiornamento",
    "l_reboot": "Riavvia",
    "l_last_start": "Ultimo avvio",
    "l_shutdown": "Spegni",
    "o_background": "Grande sullo sfondo",
    "o_inline": "Accanto al titolo",
    "o_auto": "Automatico (largo da 480 px)",
    "o_wide": "Sempre largo",
    "o_compact": "Sempre compatto",
    "s_general": "Generale",
    "s_actions": "Azioni",
    "s_manual": "Assegna le entità manualmente (altri NAS)",
    "s_system": "Sistema",
    "s_network": "Rete",
    "s_volume": "Volume",
    "s_drive": "Unità",
    "s_update": "Aggiornamento",
    "h_device_id": "La scheda trova tutti i volumi e le unità di questo NAS.",
    "h_hidden_devices": "Vale solo se sopra è selezionato un NAS.",
    "h_image_url": "Vuoto = immagine predefinita DS720+ integrata.",
    "temperature": "Temperatura",
    "lifetime": "Vita utile",
    "sectors": "Settori",
    "security": "Sicurezza",
    "version": "Versione",
    "download": "Download",
    "upload": "Upload",
    "used_small": "utilizzato",
    "used": "Utilizzato",
    "free": "Libero",
    "total": "Totale",
    "last_start": "Ultimo avvio",
    "restart": "Riavvia",
    "restart_sub": "Riavvia il NAS",
    "shutdown": "Spegni",
    "shutdown_sub": "Spegni il NAS",
    "tap_again": "Tocca di nuovo",
    "to_confirm": "per confermare",
    "sent": "Inviato",
    "no_nas": "Ancora nessun dato del NAS. Seleziona il tuo NAS nelle impostazioni della scheda o assegna le entità manualmente.",
    "description": "Scheda NAS con effetto vetro, ottimizzata per iPhone, iPad e chiosco verticale."
  },
  "pt": {
    "l_device_id": "NAS (integração Synology DSM)",
    "l_hidden_devices": "Ocultar volumes e discos",
    "l_title": "Título",
    "l_subtitle": "Subtítulo",
    "l_show_image": "Mostrar imagem do dispositivo",
    "l_image_mode": "Apresentação da imagem",
    "l_layout": "Layout",
    "l_image_url": "Imagem própria do dispositivo (URL, opcional)",
    "l_scale": "Tamanho (quiosque: 1,2 – 1,5)",
    "l_show_reboot": "Mostrar «Reiniciar»",
    "l_show_shutdown": "Mostrar «Desligar»",
    "l_confirm_actions": "Pedir confirmação para reiniciar/desligar",
    "l_temperature": "Temperatura",
    "l_cpu": "Utilização da CPU",
    "l_memory": "Utilização da memória / RAM",
    "l_security": "Estado de segurança",
    "l_inbound": "Entrada / transferência",
    "l_outbound": "Saída / envio",
    "l_volume_percent": "Volume utilizado (%)",
    "l_volume_used": "Espaço utilizado",
    "l_status": "Estado",
    "l_lifetime": "Abaixo da vida útil mínima",
    "l_sectors": "Limite de setores danificados excedido",
    "l_update": "Entidade de atualização",
    "l_reboot": "Reiniciar",
    "l_last_start": "Último arranque",
    "l_shutdown": "Desligar",
    "o_background": "Grande no fundo",
    "o_inline": "Ao lado do título",
    "o_auto": "Automático (largo a partir de 480 px)",
    "o_wide": "Sempre largo",
    "o_compact": "Sempre compacto",
    "s_general": "Geral",
    "s_actions": "Ações",
    "s_manual": "Atribuir entidades manualmente (outros NAS)",
    "s_system": "Sistema",
    "s_network": "Rede",
    "s_volume": "Volume",
    "s_drive": "Disco",
    "s_update": "Atualização",
    "h_device_id": "O cartão encontra todos os volumes e discos deste NAS.",
    "h_hidden_devices": "Só se aplica se houver um NAS selecionado acima.",
    "h_image_url": "Vazio = imagem predefinida DS720+ integrada.",
    "temperature": "Temperatura",
    "lifetime": "Vida útil",
    "sectors": "Setores",
    "security": "Segurança",
    "version": "Versão",
    "download": "Receção",
    "upload": "Envio",
    "used_small": "utilizado",
    "used": "Utilizado",
    "free": "Livre",
    "total": "Total",
    "last_start": "Último arranque",
    "restart": "Reiniciar",
    "restart_sub": "Reiniciar o NAS",
    "shutdown": "Desligar",
    "shutdown_sub": "Desligar o NAS",
    "tap_again": "Toque novamente",
    "to_confirm": "para confirmar",
    "sent": "Enviado",
    "no_nas": "Ainda sem dados do NAS. Selecione o seu NAS nas definições do cartão ou atribua as entidades manualmente.",
    "description": "Cartão NAS com aspeto de vidro, otimizado para iPhone, iPad e quiosque na vertical."
  },
  "uk": {
    "l_device_id": "NAS (інтеграція Synology DSM)",
    "l_hidden_devices": "Приховати томи та диски",
    "l_title": "Заголовок",
    "l_subtitle": "Підзаголовок",
    "l_show_image": "Показувати зображення пристрою",
    "l_image_mode": "Вигляд зображення",
    "l_layout": "Макет",
    "l_image_url": "Власне зображення пристрою (URL, необов’язково)",
    "l_scale": "Розмір (кіоск: 1,2 – 1,5)",
    "l_show_reboot": "Показувати «Перезапустити»",
    "l_show_shutdown": "Показувати «Вимкнути»",
    "l_confirm_actions": "Підтверджувати перезапуск і вимкнення",
    "l_temperature": "Температура",
    "l_cpu": "Використання ЦП",
    "l_memory": "Використання пам’яті / RAM",
    "l_security": "Стан безпеки",
    "l_inbound": "Вхідний трафік",
    "l_outbound": "Вихідний трафік",
    "l_volume_percent": "Використано тому (%)",
    "l_volume_used": "Зайняте місце",
    "l_status": "Стан",
    "l_lifetime": "Залишковий ресурс нижчий за мінімум",
    "l_sectors": "Перевищено межу пошкоджених секторів",
    "l_update": "Сутність оновлення",
    "l_reboot": "Перезапустити",
    "l_last_start": "Останній запуск",
    "l_shutdown": "Вимкнути",
    "o_background": "Велике на тлі",
    "o_inline": "Поруч із заголовком",
    "o_auto": "Автоматично (широкий від 480 px)",
    "o_wide": "Завжди широкий",
    "o_compact": "Завжди компактний",
    "s_general": "Загальне",
    "s_actions": "Дії",
    "s_manual": "Призначити сутності вручну (інші NAS)",
    "s_system": "Система",
    "s_network": "Мережа",
    "s_volume": "Том",
    "s_drive": "Диск",
    "s_update": "Оновлення",
    "h_device_id": "Картка знаходить усі томи та диски цього NAS.",
    "h_hidden_devices": "Діє, лише якщо вище вибрано NAS.",
    "h_image_url": "Порожньо = вбудоване стандартне зображення DS720+.",
    "temperature": "Температура",
    "lifetime": "Ресурс",
    "sectors": "Сектори",
    "security": "Безпека",
    "version": "Версія",
    "download": "Отримання",
    "upload": "Надсилання",
    "used_small": "зайнято",
    "used": "Зайнято",
    "free": "Вільно",
    "total": "Усього",
    "last_start": "Останній запуск",
    "restart": "Перезапустити",
    "restart_sub": "Перезапустити NAS",
    "shutdown": "Вимкнути",
    "shutdown_sub": "Вимкнути NAS",
    "tap_again": "Торкніться ще раз",
    "to_confirm": "для підтвердження",
    "sent": "Надіслано",
    "no_nas": "Даних NAS ще немає. Виберіть свій NAS у налаштуваннях картки або призначте сутності вручну.",
    "description": "Картка NAS у скляному стилі, оптимізована для iPhone, iPad і вертикального кіоску."
  }
};
const NASLang=(hass)=>{const l=String(hass?.locale?.language||hass?.language||globalThis.document?.querySelector?.("home-assistant")?.hass?.locale?.language||globalThis.document?.documentElement?.lang||globalThis.navigator?.language||"en").toLowerCase().split(/[-_]/)[0];return Object.hasOwn(NAS_I18N,l)?l:"en";};
const NAST=(hass)=>NAS_I18N[NASLang(hass)];
const DEF={device_id:"",hidden_devices:[],title:"DS720+",subtitle:"Synology NAS",show_image:true,image_mode:"background",layout:"auto",image_url:"",scale:1,confirm_actions:true,show_reboot:true,show_shutdown:true,
temperature_entity:"sensor.diskstation_temperatur",cpu_entity:"sensor.diskstation_cpu_auslastung_gesamt",memory_entity:"sensor.diskstation_speichernutzung_real",security_entity:"binary_sensor.diskstation_sicherheitsstatus",
inbound_entity:"sensor.diskstation_download_durchsatz",outbound_entity:"sensor.diskstation_upload_durchsatz",
volume_title:"Volume 1",volume_percent_entity:"sensor.diskstation_volume_1_verwendetes_volumen",volume_used_entity:"sensor.diskstation_volume_1_belegter_speicherplatz",volume_status_entity:"sensor.diskstation_volume_1_status",
drive1_title:"Drive 1",drive1_temperature_entity:"sensor.diskstation_drive_1_temperatur",drive1_lifetime_entity:"binary_sensor.diskstation_drive_1_unterhalb_der_mindestrestlebensdauer",drive1_sectors_entity:"binary_sensor.diskstation_drive_1_max_fehlerhafte_sektoren_uberschritten",drive1_status_entity:"sensor.diskstation_drive_1_status",
drive2_title:"Drive 2",drive2_temperature_entity:"sensor.diskstation_drive_2_temperatur",drive2_lifetime_entity:"binary_sensor.diskstation_drive_2_unterhalb_der_mindestrestlebensdauer",drive2_sectors_entity:"binary_sensor.diskstation_drive_2_max_fehlerhafte_sektoren_uberschritten",drive2_status_entity:"sensor.diskstation_drive_2_status",
update_title:"DSM Update",update_entity:"update.diskstation_dsm_update",reboot_entity:"button.diskstation_reboot",last_start_entity:"sensor.diskstation_letzter_start",shutdown_entity:"button.diskstation_shutdown"};
// Von Hand zugeordnete Volumes und Laufwerke: Volume 1 heißt aus Kompatibilitätsgründen nur "volume_"
const MAX_VOLUMES=4,MAX_DRIVES=8,VOLUME=n=>n===1?"volume_":`volume${n}_`,DRIVE=n=>`drive${n}_`;
const VOLUME_KEYS=["percent","used","status"],DRIVE_KEYS=["temperature","lifetime","sectors","status"];
const range=n=>Array.from({length:n},(_,i)=>i+1);
// Woran die Entitäten der Integration "Synology DSM" erkannt werden: Bereich, Übersetzungsschlüssel oder (ohne Schlüssel) Geräteklasse
const SYNO={
  main:{temperature_entity:["sensor","",["temperature"]],cpu_entity:["sensor","cpu_total_load"],memory_entity:["sensor","memory_real_usage"],security_entity:["binary_sensor","status"],
    inbound_entity:["sensor","network_down"],outbound_entity:["sensor","network_up"],update_entity:["update","update"],reboot_entity:["button","",["restart"]],
    last_start_entity:["sensor","",["uptime","timestamp"]],shutdown_entity:["button","shutdown"]},
  volume:{percent:["sensor","volume_percentage_used"],used:["sensor","volume_size_used"],status:["sensor","volume_status"]},
  drive:{temperature:["sensor","",["temperature"]],lifetime:["binary_sensor","disk_below_remain_life_thr"],sectors:["binary_sensor","disk_exceed_bad_sector_thr"],status:["sensor","disk_status"]}};

// Gleicht den Inhalt eines Elements an neues Markup an, statt ihn neu aufzubauen: Elemente an derselben Stelle mit
// demselben Tag (und derselben Kennung) bleiben bestehen, nur geänderte Attribute und Texte werden gesetzt. So bleiben
// Tastaturfokus, laufende Übergänge und geladene Bilder erhalten. Das Markup stammt aus denselben, maskierenden
// Vorlagen wie beim ersten Aufbau; ein <template> führt nichts aus und lädt nichts.
function nasMorph(el,html){
  const tpl=document.createElement("template");
  tpl.innerHTML=html;
  const KEYS=["data-more","data-press"];
  const key=n=>{for(const a of KEYS){const v=n.getAttribute(a);if(v!==null)return a+"="+v;}return"";};
  const same=(a,b)=>a.nodeType===b.nodeType&&(a.nodeType!==1||(a.tagName===b.tagName&&a.namespaceURI===b.namespaceURI&&key(a)===key(b)));
  const sync=(from,to)=>{
    let f=from.firstChild,t=to.firstChild;
    while(t){
      const nt=t.nextSibling;
      if(f&&same(f,t)){
        if(f.nodeType===1){
          for(const a of Array.from(f.attributes))if(!t.hasAttribute(a.name))f.removeAttribute(a.name);
          for(const a of Array.from(t.attributes))if(f.getAttribute(a.name)!==a.value)f.setAttribute(a.name,a.value);
          sync(f,t);
        }else if(f.nodeValue!==t.nodeValue)f.nodeValue=t.nodeValue;
        f=f.nextSibling;
      }else if(f){const nf=f.nextSibling;from.replaceChild(t,f);f=nf;}
      else from.appendChild(t);
      t=nt;
    }
    while(f){const nf=f.nextSibling;from.removeChild(f);f=nf;}
  };
  sync(el,tpl.content);
}

class NasCard extends HTMLElement{
  constructor(){super();this.attachShadow({mode:"open"}).innerHTML=`<style>${NasCard.css}</style>`;this._raw={};this._config={...DEF};this._sig="";this._acts=new Map();this._badImg=new Set();}
  // Neue Karte: das erste gefundene Synology-NAS vorauswählen
  static getStubConfig(hass){
    const e=Object.values(hass?.entities||{}).find(e=>e.platform==="synology_dsm"&&e.translation_key==="cpu_total_load"&&e.device_id);
    // Auswahllisten und Regler im Editor zeigen nur gespeicherte Werte an
    const shown={image_mode:DEF.image_mode,layout:DEF.layout,scale:DEF.scale};
    return e?{device_id:e.device_id,...shown}:shown;
  }
  static getConfigForm(){
    // "default" zeigt den Vorgabewert an, solange nichts gespeichert ist (sonst stünden Schalter auf Aus)
    const T=NAST(),e=n=>({name:n,selector:{entity:{}}}),t=n=>({name:n,default:DEF[n],selector:{text:{}}}),b=n=>({name:n,default:DEF[n],selector:{boolean:{}}}),x=(name,title,schema)=>({type:"expandable",name,title,flatten:true,schema});
    const syno={filter:{integration:"synology_dsm"}},group=(prefix,keys)=>[t(prefix+"title"),...keys.map(k=>e(`${prefix}${k}_entity`))];
    // Beschriftung aus dem Schlüssel: "drive3_status_entity" -> l_status, "volume_percent_entity" -> l_volume_percent
    const label=n=>T["l_"+n.replace(/_entity$/,"").replace(/^drive\d_/,"").replace(/^volume\d?_(title|status)$/,"$1").replace(/^volume\d_/,"volume_").replace(/^update_title$/,"title")];
    return{schema:[
      {name:"device_id",selector:{device:syno}},
      {name:"hidden_devices",selector:{device:{...syno,multiple:true}}},
      x("general",T.s_general,[t("title"),t("subtitle"),b("show_image"),{name:"image_mode",default:DEF.image_mode,selector:{select:{mode:"dropdown",options:[{value:"background",label:T.o_background},{value:"inline",label:T.o_inline}]}}},{name:"layout",default:DEF.layout,selector:{select:{mode:"dropdown",options:[{value:"auto",label:T.o_auto},{value:"wide",label:T.o_wide},{value:"compact",label:T.o_compact}]}}},t("image_url"),{name:"scale",default:DEF.scale,selector:{number:{min:.8,max:1.8,step:.05,mode:"slider"}}}]),
      x("actions",T.s_actions,[b("show_reboot"),b("show_shutdown"),b("confirm_actions")]),
      x("manual",T.s_manual,[
        x("system",T.s_system,["temperature","cpu","memory","security","last_start","reboot","shutdown"].map(k=>e(k+"_entity"))),
        x("network",T.s_network,[e("inbound_entity"),e("outbound_entity")]),
        ...range(MAX_VOLUMES).map(n=>x("volume"+n,`${T.s_volume} ${n}`,group(VOLUME(n),VOLUME_KEYS))),
        ...range(MAX_DRIVES).map(n=>x("drive"+n,`${T.s_drive} ${n}`,group(DRIVE(n),DRIVE_KEYS))),
        x("update",T.s_update,[t("update_title"),e("update_entity")])])],
      computeLabel:s=>label(s.name),computeHelper:s=>T["h_"+s.name]};
  }
  // Größenänderungen im nächsten Bild auswerten statt direkt im Callback: Schriftstufe und Layout ändern die Höhe der
  // Card, und eine Größenänderung innerhalb des Callbacks meldet der Browser als Fehler ("ResizeObserver loop …")
  connectedCallback(){
    if(!this._ro)this._ro=new ResizeObserver(()=>{cancelAnimationFrame(this._raf);this._raf=requestAnimationFrame(()=>{this._applyTier();this._layout();this._measure();});});
    this._ro.observe(this);this._applyTier();this._layout();
  }
  disconnectedCallback(){this._ro?.disconnect();cancelAnimationFrame(this._raf);}
  // Schriftstufe nach Breite (14/15/17/19/22 px ab 0/400/600/800/1000 px) mit ±12 px Hysterese: Ändert eine
  // ein- und ausblendende Scrollleiste die Breite um wenige Pixel, kippt die Stufe nicht hin und her (sonst schwingt die Höhe mit)
  _applyTier(){
    const w=this.clientWidth;if(!w)return;
    const T=[0,400,600,800,1000],S=[14,15,17,19,22],H=12;
    let t=this._tier;
    if(t===undefined){t=0;for(let i=1;i<T.length;i++)if(w>=T[i])t=i;}
    else{while(t<T.length-1&&w>=T[t+1]+H)t++;while(t>0&&w<T[t]-H)t--;}
    if(t!==this._tier){this._tier=t;this.style.setProperty("--fs",S[t]+"px");}
  }
  // Layout-Stufen nach Kartenbreite, alle mit ±12 px Hysterese (wie die Schriftstufen): Jede Stufe ändert die Höhe der
  // Card, und eine dadurch ein- und ausblendende Scrollleiste würde die Breite sonst endlos um die Schwelle kippen.
  //   wide ab 480 px (oder per Option erzwungen/abgeschaltet), w560: Aktionen in einer Reihe, w620: vier Messwerte
  //   nebeneinander, slim bis 340 px: alles einspaltig
  _layoutClasses(){
    const w=this.clientWidth,H=12,L=this._lay||(this._lay={}),l=this._config.layout;
    if(w){
      const up=(k,at)=>{L[k]=L[k]===undefined?w>=at:L[k]?w>=at-H:w>=at+H;};
      up("wide",480);up("w560",560);up("w620",620);
      L.slim=L.slim===undefined?w<=340:L.slim?w<=340+H:w<=340-H;
      // Ring 7,5em (breites Layout: 8em), sobald 34 % der Volume-Fläche dafür reichen, sonst 6,5em – feste Stufen statt stufenlos, damit die Höhe nicht mit der Breite wächst
      const sc=this._scale(),fs=[14,15,17,19,22][this._tier||0]*sc;
      up("r75",Math.round(24.56*fs+32*sc));up("r80",Math.round(26.03*fs+32*sc));
    }
    const wide=l==="wide"||(l!=="compact"&&!!L.wide);
    return{wide,w560:wide&&!!L.w560,w620:wide&&!!L.w620,slim:!!L.slim,r75:!!L.r75,r80:!!L.r80};
  }
  _layout(){const card=this.shadowRoot?.querySelector("ha-card");if(!card)return;const c=this._layoutClasses();for(const k in c)card.classList.toggle(k,c[k]);}
  setConfig(c){
    this._raw=c;this._config={...DEF,...c};this._sig="";this._syno=null;
    // Ohne Bestätigung gibt es keine offene Nachfrage mehr
    if(this._config.confirm_actions===false)for(const[k,v]of[...this._acts])if(v.state==="arm"){clearTimeout(v.timer);this._acts.delete(k);}
    this._update();
  }
  set hass(h){this._hass=h;this._update();}
  get hass(){return this._hass;}
  getCardSize(){return 12;}
  // min_rows verhindert, dass im Layout-Editor weniger Zeilen eingestellt werden als der Inhalt braucht
  getGridOptions(){return{columns:12,min_columns:4,min_rows:this._minRows||Math.ceil((900*this._scale()+8)/64)};}
  // scale auf 0,8 – 1,8 begrenzen; ungültige Werte = 1
  _scale(){return Math.min(1.8,Math.max(.8,Number(this._config.scale)||1));}
  // Natürliche Inhaltshöhe in Grid-Zeilen umrechnen (HA: 56 px Zeile + 8 px Abstand)
  _measure(){
    const card=this.shadowRoot?.querySelector("ha-card"),main=card?.querySelector("main");
    if(!main||!this.clientWidth)return;
    const cs=getComputedStyle(card),hs=getComputedStyle(this);
    const h=main.offsetHeight+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth);
    const rh=parseFloat(hs.getPropertyValue("--row-height"))||56,gap=parseFloat(hs.getPropertyValue("--row-gap"))||8;
    this._minRows=Math.max(1,Math.ceil((h+gap)/(rh+gap)));
  }

  // Entität aus der Konfiguration. Die Vorgabe gilt nur, wenn es sie gibt – sonst bliebe ein geleertes Feld für immer belegt
  _exists(id){return!!(id&&(this._hass?.states?.[id]||this._hass?.entities?.[id]));}
  _own(key){const v=this._raw[key];if(v!==undefined&&v!==null)return v;return this._exists(DEF[key])?DEF[key]:"";}
  // Ausgewähltes NAS mit seinen Volumes und Laufwerken. Die Listen ändern sich selten: neu suchen nur bei geänderten Registern
  _devices(){
    const{entities,devices}=this._hass||{},c=this._config;
    if(!c.device_id)return null;
    if(this._syno?.entities!==entities||this._syno?.devices!==devices){
      const all=Object.values(entities||{}).filter(e=>e.platform==="synology_dsm");
      let nas=devices?.[c.device_id];
      // Gewähltes Laufwerk oder Volume: das NAS darüber. Das NAS selbst kann an einem fremden Gerät hängen (z. B. FRITZ!Box)
      if(all.some(e=>e.device_id===nas?.via_device_id))nas=devices[nas.via_device_id]||nas;
      const of={};
      if(nas)for(const e of all)if(e.device_id===nas.id||devices[e.device_id]?.via_device_id===nas.id)(of[e.device_id]||=[]).push(e);
      const hidden=[].concat(c.hidden_devices||[]);
      // "NAS (Drive 1)" -> "Drive 1"; ein vom Benutzer vergebener Name gilt unverändert
      const name=d=>d.name_by_user||String(d.name||"").replace(/^[^(]*\((.*)\)$/,"$1");
      const parts=Object.keys(of).filter(id=>id!==nas.id&&!hidden.includes(id)).map(id=>({title:name(devices[id]),order:String(devices[id].name),list:of[id]}))
        .sort((a,b)=>a.order.localeCompare(b.order,undefined,{numeric:true}));
      const having=k=>parts.filter(p=>p.list.some(e=>e.translation_key===k));
      this._syno={entities,devices,nas,ids:new Set(Object.values(of).flat().map(e=>e.entity_id)),main:nas&&of[nas.id]||[],volumes:having("volume_status"),drives:having("disk_status")};
    }
    return this._syno;
  }
  _find(list,[domain,key,classes]){
    return list.find(e=>e.entity_id.startsWith(domain+".")&&(key?e.translation_key===key:!e.translation_key&&classes.includes(this._s(e.entity_id)?.attributes?.device_class)))?.entity_id||"";
  }
  // Was die Karte zeigt: Titel, Entitäten, Volumes und Laufwerke. Was nicht zugeordnet ist, fehlt und wird nicht gezeichnet
  _view(){
    const c=this._config,syno=this._devices(),auto=syno?.nas,v={title:c.title,volumes:[],drives:[]};
    for(const k in SYNO.main){
      // Mit ausgewähltem NAS zählt eine eigene Zuordnung nur, wenn sie von der Vorgabe abweicht, existiert und nicht zu
      // einem anderen Synology-NAS gehört (sonst träfe "Herunterfahren" nach dem Kopieren einer Karte das falsche Gerät)
      const own=this._own(k),foreign=auto&&this._hass.entities?.[own]?.platform==="synology_dsm"&&!syno.ids.has(own);
      v[k]=!auto?own:own!==DEF[k]&&this._exists(own)&&!foreign?own:this._find(syno.main,SYNO.main[k]);
    }
    if(auto){
      if(c.title===DEF.title)v.title=auto.model||c.title;
      const pick=(parts,map)=>parts.map(p=>({title:p.title,...Object.fromEntries(Object.entries(map).map(([k,m])=>[k,this._find(p.list,m)]))}));
      v.volumes=pick(syno.volumes,SYNO.volume);v.drives=pick(syno.drives,SYNO.drive);
    }else{
      const pick=(max,prefix,keys,label)=>range(max).map(n=>({title:c[prefix(n)+"title"]||`${label} ${n}`,...Object.fromEntries(keys.map(k=>[k,this._own(`${prefix(n)}${k}_entity`)]))})).filter(p=>keys.some(k=>p[k]));
      v.volumes=pick(MAX_VOLUMES,VOLUME,VOLUME_KEYS,"Volume");v.drives=pick(MAX_DRIVES,DRIVE,DRIVE_KEYS,"Drive");
    }
    if(c.show_reboot===false)v.reboot_entity="";
    if(c.show_shutdown===false)v.shutdown_entity="";
    return v;
  }

  _s(id){return id&&this._hass?.states?.[id];}
  _na(s){return!s||["unavailable","unknown",""].includes(s.state);}
  _e(v){return String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");}
  _more(id){if(id)this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:true,composed:true,detail:{entityId:id}}));}
  _n(id){const s=this._s(id),n=this._na(s)?NaN:Number(String(s.state).replace(",","."));return Number.isFinite(n)?n:NaN;}
  _f(id){const s=this._s(id);if(this._na(s))return"—";try{if(this._hass?.formatEntityState)return this._hass.formatEntityState(s);}catch(_){}const u=s.attributes?.unit_of_measurement;return`${s.state}${u?` ${u}`:""}`;}
  // Zahl und Einheit getrennt
  _val(id){
    const s=this._s(id);
    if(this._na(s))return{value:"—",unit:"",num:NaN,text:true};
    const txt=this._f(id),m=String(txt).match(/^(-?[\d.,\s]+?)\s*([^\d\s.,].*)?$/),num=parseFloat(String(s.state).replace(",","."));
    if(m)return{value:m[1].trim(),unit:(m[2]||s.attributes?.unit_of_measurement||"").trim(),num,text:false};
    return{value:txt,unit:"",num:NaN,text:true};
  }
  _tone(id){
    const s=this._s(id);if(this._na(s))return"neutral";
    const d=id.split(".")[0],v=String(s.state).toLowerCase();
    if(d==="binary_sensor")return v==="on"?"error":"success";
    if(d==="update")return v==="on"?"warning":"success";
    // Wortweise prüfen: "unhealthy" oder "disconnected" sind keine guten Zustände, obwohl ein gutes Wort darin steckt
    const words=v.split(/[^a-z]+/),has=re=>words.some(w=>re.test(w)),good=has(/^(normal|ok|okay|healthy|good|safe|secure|online|connected|optimal)$/);
    if(has(/^(error|fail|bad|critical|fault|degrad|problem|crash|broken|unhealthy|unsafe|insecure|abnormal|disconnected|offline)/)||(good&&words.includes("not")))return"error";
    if(has(/^(warn|attention|pending)/))return"warning";
    if(good)return"success";
    return"neutral";
  }
  // Warnstufe: ab w orange, ab e rot (keine Zahl = normal)
  _lvl(n,w,e){return n>=e?"error":n>=w?"warning":"primary";}

  _update(){
    if(!this._hass)return;
    const v=this._view(),ids=[...Object.keys(SYNO.main).map(k=>v[k]),...[...v.volumes,...v.drives].flatMap(p=>Object.values(p))];
    const sig=JSON.stringify([this._config,v])+ids.map(id=>{const s=this._s(id);return s?`${s.state}|${s.attributes?.unit_of_measurement||""}|${s.attributes?.installed_version||""}|${s.attributes?.latest_version||""}`:"-";}).join("§")+NASLang(this._hass);
    if(sig===this._sig)return;
    this._sig=sig;this._render();
  }

  _tile(icon,id,label,tone,bar){
    if(!id)return"";
    const v=this._val(id);
    const b=bar&&!isNaN(v.num)&&v.unit==="%"?`<i class="bar"><u style="width:${Math.max(0,Math.min(100,v.num))}%"></u></i>`:"";
    return`<button class="tile tone-${tone}" data-more="${this._e(id)}" aria-label="${this._e(label)}: ${this._e(v.value)} ${this._e(v.unit)}"><span class="chip"><ha-icon icon="${icon}"></ha-icon></span><span class="lbl">${label}</span><span class="val${v.text?" txt":""}"><b>${this._e(v.value)}</b>${v.unit?`<em>${this._e(v.unit)}</em>`:""}</span>${b}</button>`;
  }
  _net(icon,id,label){
    if(!id)return"";
    const v=this._val(id);
    return`<button class="tile net tone-primary" data-more="${this._e(id)}"><span class="chip round"><ha-icon icon="${icon}"></ha-icon></span><span class="lbl">${label}</span><span class="val"><b>${this._e(v.value)}</b>${v.unit?`<em>${this._e(v.unit)}</em>`:""}</span></button>`;
  }
  _pill(id){return id?`<button class="pill tone-${this._tone(id)}" data-more="${this._e(id)}"><i class="dot"></i><b>${this._e(this._f(id))}</b></button>`:"";}
  _drive(d){
    const T=NAST(this._hass);
    // Bezeichnung links, Wert rechts – wie Belegt/Frei/Gesamt in der Volume-Box
    const row=(id,l,t)=>{if(!id)return"";const v=this._val(id);return`<button class="drow tone-${t}" data-more="${this._e(id)}"><span>${l}</span><b>${this._e(v.value)}${v.unit?` <em>${this._e(v.unit)}</em>`:""}</b></button>`;};
    return`<section class="panel drive"><header><span class="chip"><ha-icon icon="mdi:harddisk"></ha-icon></span><h3>${this._e(d.title)}</h3>${this._pill(d.status)}</header><div class="drows">${row(d.temperature,T.temperature,"primary")}${row(d.lifetime,T.lifetime,this._tone(d.lifetime))}${row(d.sectors,T.sectors,this._tone(d.sectors))}</div></section>`;
  }
  _volume(d){
    const T=NAST(this._hass),loc=this._hass?.locale?.language||this._hass?.language||"en";
    const pn=this._n(d.percent),p=Math.max(0,Math.min(100,pn||0)),u=this._n(d.used);
    const tot=p>0&&Number.isFinite(u)?u/(p/100):NaN,free=Number.isFinite(tot)?tot-u:NaN;
    const unit=this._s(d.used)?.attributes?.unit_of_measurement||"";
    const fmt=n=>Number.isFinite(n)?`${new Intl.NumberFormat(loc,{maximumFractionDigits:2}).format(n)}${unit?` ${unit}`:""}`:"—";
    return`<section class="panel volume tone-${this._lvl(p,80,90)}">
        <div class="donut"><i class="ring" style="--p:${p*3.6}deg"></i><div><b>${Number.isFinite(pn)?`${p.toLocaleString(loc,{maximumFractionDigits:1})}<em>%</em>`:"—"}</b><small>${T.used_small}</small></div></div>
        <div class="vd">
          <header><h2>${this._e(d.title)}</h2>${this._pill(d.status)}</header>
          <dl><dt>${T.used}</dt><dd>${this._e(fmt(u))}</dd><dt>${T.free}</dt><dd>${this._e(fmt(free))}</dd><dt>${T.total}</dt><dd>${this._e(fmt(tot))}</dd></dl>
        </div>
      </section>`;
  }
  // Zustand der Aktions-Schaltflächen (scharf geschaltet / gesendet) liegt in der Card und steht im Markup:
  // So übersteht er eintreffende Werte, statt beim nächsten Aufbau verloren zu gehen.
  _act(icon,id,title,sub,danger){
    if(!id)return"";
    const T=NAST(this._hass),st=this._acts.get(icon+":"+id)?.state;
    const t=st==="arm"?T.tap_again:st==="sent"?T.sent:title,u=st==="arm"?T.to_confirm:st==="sent"?"":sub;
    return`<button class="act${danger?" danger":""}${st==="arm"?" arm":""}${st==="sent"?" sent":""}${st==="busy"?" busy":""}" data-press="${this._e(id)}" data-act="${icon}"><span class="chip"><ha-icon icon="${icon}"></ha-icon></span><span class="at" lang="${NASLang(this._hass)}"><b>${this._e(t)}</b><small>${this._e(u)}</small></span></button>`;
  }
  _setAct(id,state,ms){
    clearTimeout(this._acts.get(id)?.timer);
    if(state)this._acts.set(id,{state,since:performance.now(),timer:ms?setTimeout(()=>this._setAct(id,null),ms):null});
    else this._acts.delete(id);
    if(this._hass&&this.shadowRoot.querySelector("ha-card"))this._render();
  }

  async _press(btn){
    const id=btn.dataset.press;if(!id||!this._hass)return;
    // Zustand je Schaltfläche (auch wenn zwei dieselbe Entität nutzen)
    const key=btn.dataset.act+":"+id,st=this._acts.get(key)?.state;
    // Während der Aufruf läuft oder "Gesendet" angezeigt wird, zählt ein weiteres Tippen nicht
    if(st==="busy"||st==="sent")return;
    // Ein versehentlicher Doppeltipp ist keine Bestätigung
    if(st==="arm"&&performance.now()-this._acts.get(key).since<600)return;
    // Erstes Tippen nur "scharf schalten", erst das zweite löst aus
    if(this._config.confirm_actions!==false&&st!=="arm"){this._setAct(key,"arm",4000);return;}
    // Kommt keine Antwort, ist die Schaltfläche nach 10 s wieder frei
    this._setAct(key,"busy",10000);
    const d=id.split(".")[0];
    try{
      if(d==="button")await this._hass.callService("button","press",{entity_id:id});
      else await this._hass.callService("homeassistant","toggle",{entity_id:id});
      this._setAct(key,"sent",2500);
    }catch(_){this._setAct(key,null);}
  }

  _render(){
    const c=this._config,T=NAST(this._hass),v=this._view();
    const sc=this._scale(),bgm=c.image_mode!=="inline";
    // Ein eigenes Bild, das sich nicht laden ließ, steht nicht wieder im Markup (sonst würde es beim Angleichen erneut angefordert)
    const own=String(c.image_url||"").trim();
    const img=(own&&!this._badImg.has(own)&&own)||EMBEDDED_IMAGE_URL;
    const{installed_version:iv,latest_version:lv}=this._s(v.update_entity)?.attributes||{};
    const ver=iv?(lv&&lv!==iv?`${iv} → ${lv}`:`${T.version} ${iv}`):"";
    const tiles=[
      this._tile("mdi:thermometer",v.temperature_entity,T.temperature,"primary"),
      this._tile("mdi:cpu-64-bit",v.cpu_entity,"CPU",this._lvl(this._n(v.cpu_entity),75,90),true),
      this._tile("mdi:memory",v.memory_entity,"RAM",this._lvl(this._n(v.memory_entity),80,90),true),
      this._tile("mdi:shield-check-outline",v.security_entity,T.security,this._tone(v.security_entity))].filter(Boolean);
    const net=[this._net("mdi:arrow-down",v.inbound_entity,T.download),this._net("mdi:arrow-up",v.outbound_entity,T.upload)].filter(Boolean);
    const foot=[
      v.last_start_entity&&`<button class="info" data-more="${this._e(v.last_start_entity)}"><span class="chip"><ha-icon icon="mdi:clock-outline"></ha-icon></span><span class="at"><b>${T.last_start}</b><small>${this._e(this._f(v.last_start_entity))}</small></span></button>`,
      this._act("mdi:restart",v.reboot_entity,T.restart,T.restart_sub,false),
      this._act("mdi:power",v.shutdown_entity,T.shutdown,T.shutdown_sub,true)].filter(Boolean);
    const content=`${bgm&&c.show_image?`<img class="bgimg nas" alt="" src="${this._e(img)}">`:""}<main>
      <section class="panel hero">
        <div class="top">
          <div class="title"><span class="chip big"><ha-icon icon="mdi:nas"></ha-icon></span><div><h1>${this._e(v.title)}</h1><p>${this._e(c.subtitle)}</p></div></div>
          ${c.show_image&&!bgm?`<div class="art"><img class="nas" src="${this._e(img)}" alt="NAS"></div>`:""}
        </div>
        ${tiles.length?`<div class="tiles" style="--n:${tiles.length}">${tiles.join("")}</div>`:""}
      </section>
      ${net.length?`<section class="two">${net.join("")}</section>`:""}
      ${v.volumes.map(d=>this._volume(d)).join("")}
      ${v.drives.length?`<section class="two drives${v.drives.length>2?" many":""}${v.drives.length%2?"":" even"}">${v.drives.map(d=>this._drive(d)).join("")}</section>`:""}
      ${v.update_entity?`<button class="panel update tone-${this._tone(v.update_entity)}" data-more="${this._e(v.update_entity)}"><span class="chip"><ha-icon icon="mdi:update"></ha-icon></span><span class="ut"><b>${this._e(c.update_title)}</b><small>${this._e(ver||this._f(v.update_entity))}</small></span><span class="pill static"><i class="dot"></i><b>${this._e(this._f(v.update_entity))}</b></span></button>`:""}
      ${foot.length?`<section class="foot" style="--n:${foot.length}">${foot.join("")}</section>`:""}
      ${tiles.length||net.length||v.volumes.length||v.drives.length?"":`<p class="hint">${T.no_nas}</p>`}
    </main>`.replace(/>\s+</g,"><").trim();
    // Erster Aufbau (und bei geänderter Konfiguration oder Sprache) vollständig; danach wird der Inhalt nur angeglichen:
    // Schaltflächen und Bild bleiben bestehen, der Tastaturfokus bleibt erhalten, Ring und Balken gleiten zum neuen Wert.
    const lay=this._layoutClasses(),cls=`${bgm?"bgm":""}${Object.keys(lay).filter(k=>lay[k]).map(k=>" "+k).join("")}`.trim();
    const buildKey=JSON.stringify(c)+NASLang(this._hass);
    const card=this.shadowRoot.querySelector("ha-card");
    if(card&&this._buildKey===buildKey){
      card.className=cls;
      nasMorph(card,content);
    }else{
      this._buildKey=buildKey;
      this.shadowRoot.innerHTML=`<style>${NasCard.css}</style><ha-card class="${cls}" style="--s:${sc}">${content}</ha-card>`;
    }
    const im=this.shadowRoot.querySelector(".nas");
    if(im)im.onerror=()=>{const src=im.getAttribute("src");if(src!==EMBEDDED_IMAGE_URL){this._badImg.add(src);im.src=EMBEDDED_IMAGE_URL;}else im.style.display="none";};
    this.shadowRoot.querySelectorAll("[data-more]").forEach(x=>x.onclick=()=>this._more(x.dataset.more));
    this.shadowRoot.querySelectorAll("[data-press]").forEach(x=>x.onclick=()=>this._press(x));
    this._layout();
    this._measure();
  }

  static get css(){return`
    :host{display:block;width:100%;height:100%;container-type:inline-size;
      --txt:var(--primary-text-color,#111);--mut:var(--secondary-text-color,#777);--pri:var(--primary-color,#03a9f4);
      --ok:var(--success-color,#4caf50);--warn:var(--warning-color,#ff9800);--err:var(--error-color,#f44336);
      --line:color-mix(in srgb,var(--txt) 12%,transparent);--fill:color-mix(in srgb,var(--txt) 5%,transparent);--fill-hi:color-mix(in srgb,var(--txt) 10%,transparent)}
    *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
    button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;text-align:left;border:0;background:none;padding:0}
    /* Hintergrund, Rand, Radius und Blur kommen vom Theme (z. B. Frosted Glass) */
    ha-card{--s:1;position:relative;font-size:calc(var(--fs,14px)*var(--s));height:100%;overflow:hidden;color:var(--txt);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    main{padding:calc(16px*var(--s));display:grid;gap:.6em}
    .tone-primary{--t:var(--pri)}.tone-success{--t:var(--ok)}.tone-warning{--t:var(--warn)}.tone-error{--t:var(--err)}.tone-neutral{--t:var(--mut)}
    .panel{background:var(--fill);border:1px solid var(--line);border-radius:1.1em}
    .chip{--t:var(--pri);flex:none;display:grid;place-items:center;width:2.1em;height:2.1em;border-radius:.65em;background:color-mix(in srgb,var(--t) 18%,transparent);color:var(--t)}
    .chip ha-icon{--mdc-icon-size:1.3em}.chip.big{width:2.8em;height:2.8em;border-radius:.85em}.chip.big ha-icon{--mdc-icon-size:1.7em}.chip.round{border-radius:50%}
    .pill{display:inline-flex;align-items:center;gap:.5em;min-height:2em;padding:.15em .8em .15em .6em;border-radius:999px;color:var(--txt);background:color-mix(in srgb,var(--t) 16%,transparent);border:1px solid color-mix(in srgb,var(--t) 40%,transparent)}
    .pill b{font-weight:600;font-size:.9em;white-space:nowrap}
    .dot{width:.6em;height:.6em;border-radius:50%;background:var(--t);box-shadow:0 0 .55em .05em color-mix(in srgb,var(--t) 70%,transparent)}

    .hero{padding:0;display:grid;gap:.8em;background:none;border:0}
    .top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,38%);align-items:center;gap:.6em}
    .title{display:flex;align-items:center;gap:.7em;min-width:0}
    h1{margin:0;font-size:1.7em;font-weight:600;line-height:1.1;letter-spacing:-.01em}
    .title p{margin:.25em 0 0;color:var(--mut);font-size:.9em}
    .art{display:flex;justify-content:flex-end}
    .art img{display:block;max-width:100%;max-height:6.5em;object-fit:contain;filter:drop-shadow(0 .4em .5em rgba(0,0,0,.25))}

    .tiles,.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6em}
    /* Laufwerke nebeneinander, auch kompakt; untereinander erst, wenn eine Box schmaler als 11em würde */
    .two.drives{--min:11em;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--min)),1fr))}
    /* ab drei Laufwerken schon früher nebeneinander (sonst wird die Card am Handy sehr lang), gerade Anzahl immer zu zweit */
    .two.drives.many{--min:10em}.two.drives.even{--min:max(10em,34%)}.two.drives.even:not(.many){--min:max(11em,34%)}
    /* langer Zustand: eigene Zeile, notfalls gekürzt – er darf nicht aus der Box ragen */
    .drive header .pill{flex:none;max-width:100%}.drive header .pill b{min-width:0;overflow:hidden;text-overflow:ellipsis}
    /* schmale Laufwerksbox: Symbol im Kopf weg, Pill enger – so bleibt der Text in der Box */
    @container (max-width:16em){.drive header{gap:.45em}.drive header .chip{display:none}.drive header .pill{gap:.35em;padding:.1em .6em .1em .45em}}
    .tile{min-width:0;min-height:5.6em;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:.55em;align-items:center;padding:.75em;
      background:var(--fill);border:1px solid var(--line);border-radius:1em}
    .tile:active,.drow:active,.act:active,.info:active,.update:active{background:var(--fill-hi);transform:scale(.985)}
    @media (hover:hover){.drow:hover,.tile:hover,.act:hover,.info:hover,.update:hover{background:var(--fill-hi)}}
    .tile:focus-visible,.drow:focus-visible,.act:focus-visible,.info:focus-visible,.update:focus-visible,.pill:focus-visible{outline:2px solid var(--pri);outline-offset:2px}
    .lbl{font-size:.85em;line-height:1.15;color:var(--mut);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
    .val{grid-column:1/-1;display:flex;align-items:baseline;gap:.3em;min-width:0;margin-top:.45em}
    .val b{font-size:1.75em;font-weight:600;line-height:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
    .val.txt b{font-size:1.2em;line-height:1.15}
    .val em{font-style:normal;font-size:.9em;color:var(--mut);white-space:nowrap}
    .bar{grid-column:1/-1;display:block;height:.3em;border-radius:.2em;margin-top:.55em;background:var(--line);overflow:hidden}
    .bar u{display:block;height:100%;border-radius:inherit;background:var(--t);text-decoration:none;transition:width .4s}
    /* Warnungen färben Symbol und Wert, sonst fallen sie nicht auf */
    .tile.tone-warning .chip,.update.tone-warning .chip{--t:var(--warn)}.tile.tone-error .chip,.update.tone-error .chip{--t:var(--err)}
    .tile.tone-warning .val b,.tile.tone-error .val b{color:var(--t)}
    .net{min-height:5em}
    /* ungerade Anzahl: Das letzte Feld füllt die Zeile */
    .tiles>:where(:last-child:nth-child(odd)),.two>.net:only-child,.foot>:where(.act:only-child,.info+.act:last-child){grid-column:1/-1}
    .hint{margin:0;padding:1em 0;color:var(--mut)}

    .volume{padding:1em;display:grid;grid-template-columns:minmax(6.5em,34%) minmax(0,1fr);gap:1em;align-items:center}
    /* feste Größe je Layout-Stufe: Die Card darf mit der Breite nicht stetig höher werden, sonst pendelt sie mit einer ein- und ausblendenden Scrollleiste */
    .donut{position:relative;width:6.5em;aspect-ratio:1}
    .r75 .donut{width:7.5em}
    .ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--t) var(--p),var(--line) 0);
      -webkit-mask:radial-gradient(circle,transparent 58%,#000 59%);mask:radial-gradient(circle,transparent 58%,#000 59%)}
    .donut>div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
    .donut b{font-size:1.5em;font-weight:600;line-height:1}.donut b em{font-style:normal;font-size:.6em;color:var(--mut);margin-left:.1em}
    .donut small{font-size:.75em;color:var(--mut);margin-top:.2em}
    .vd{min-width:0}
    .vd header{display:flex;align-items:center;justify-content:space-between;gap:.5em;flex-wrap:wrap}
    h2{margin:0;font-size:1.2em;font-weight:600}
    dl{display:grid;grid-template-columns:1fr auto;gap:.35em .8em;margin:.7em 0 0;font-size:.95em}
    dt{color:var(--mut)}dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}

    .drive{min-width:0;container-type:inline-size;padding:.8em;display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:.6em}
    .drive header{display:flex;flex-wrap:wrap;align-items:center;gap:.6em;min-height:2.1em}
    h3{margin:0;flex:1 1 auto;font-size:1.05em;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .drows{display:grid;gap:.1em;font-size:.95em}
    .drow{min-width:0;min-height:2.1em;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.55em;padding:.2em .4em;margin:0 -.4em;border-radius:.6em}
    .drow span{color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .drow b{font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}
    .drow.tone-warning b,.drow.tone-error b{color:var(--t)}
    .drow b em{font-style:normal;font-weight:400;color:var(--mut)}

    .update{width:100%;min-height:3.8em;padding:.6em .9em;display:flex;align-items:center;gap:.8em}
    .ut{flex:1;min-width:0;display:flex;flex-direction:column;gap:.15em}.ut b{font-size:1.05em}.ut small{color:var(--mut);font-size:.85em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

    .foot{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6em}
    .info,.act{min-width:0;min-height:3.6em;display:flex;align-items:center;gap:.7em;padding:.55em .8em;background:var(--fill);border:1px solid var(--line);border-radius:1em}
    .info{grid-column:1/-1}.info .at small{white-space:normal}
    .at{display:flex;flex-direction:column;gap:.15em;min-width:0}.at b{font-size:1em;overflow-wrap:anywhere;-webkit-hyphens:auto;hyphens:auto}.at small{color:var(--mut);font-size:.82em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .act.danger .chip,.act.arm .chip{--t:var(--err)}
    .act.arm{background:color-mix(in srgb,var(--err) 18%,transparent);border-color:var(--err)}
    .act.sent{border-color:var(--ok)}.act.sent .chip{--t:var(--ok)}
    .act.busy{opacity:.6}

    /* Breites Layout (.wide ab 480 px oder per Option; dazu .w560, .w620 und .slim bis 340 px, alle von _layoutClasses() mit
       Hysterese gesetzt): Laufwerke nebeneinander, Aktionen in einer Reihe */
    /* Netzwerk im breiten Layout einzeilig: Symbol, Bezeichnung links, Wert rechts */
    .wide .net{min-height:3.6em;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:auto}
    .wide .net .val{grid-column:auto;margin-top:0;justify-content:flex-end}
    .wide .art img{max-height:5.2em}.wide.r80 .donut{width:8em}
    .wide .drive{padding:.7em .9em}
    .wide .info,.wide .act{padding:.6em .7em}
    /* Aktionen in einer Reihe, sobald genug Breite da ist; schmaler: "Letzter Start" in eigener Zeile darüber */
    .w560 .foot{grid-template-columns:repeat(var(--n),minmax(0,1fr))}.w560 .foot>*{grid-column:auto}.w560 .info{order:1}.w560 .foot .act.danger{order:2}
    /* vier Messwerte nebeneinander erst, wenn sie Platz haben */
    .w620 .tiles{grid-template-columns:repeat(var(--n),minmax(0,1fr))}.w620 .tiles>*{grid-column:auto}
    /* sehr schmal */
    .slim .top{grid-template-columns:1fr}.slim .art{justify-content:flex-start}.slim .volume{grid-template-columns:1fr;justify-items:center}.slim .donut{width:7.5em}.slim .vd{width:100%}.slim .two.drives{grid-template-columns:1fr}.slim .two{grid-template-columns:1fr}

    /* Gerätebild groß im Hintergrund (image_mode: background) – nur Maske + Deckkraft, kein Blur */
    .bgm main{position:relative;z-index:1}
    .bgm .top{grid-template-columns:1fr}
    .bgimg{position:absolute;z-index:0;top:.9em;right:.7em;width:70%;height:21em;object-fit:contain;object-position:right top;opacity:.52;pointer-events:none;
      -webkit-mask-image:radial-gradient(ellipse 60% 66% at 70% 36%,#000 28%,transparent 76%);mask-image:radial-gradient(ellipse 60% 66% at 70% 36%,#000 28%,transparent 76%)}
    @container (max-width:399px){.bgimg{width:90%;right:.4em;height:18em;opacity:.4}}
    @container (min-width:700px){.bgimg{height:19em}}
    @media (prefers-reduced-motion:reduce){.bar u{transition:none}}
  `;}
}
// Ein alter, noch irgendwo geladener 1.0.1-Loader hat Methoden der Klasse überschrieben – das wird so verhindert
Object.freeze(NasCard.prototype);
if(!customElements.get("nas-card"))customElements.define("nas-card",NasCard);
window.customCards=window.customCards||[];
if(!window.customCards.some(c=>c.type==="nas-card"))window.customCards.push({type:"nas-card",name:"NAS Card",description:NAST().description,preview:true,documentationURL:"https://github.com/BeGiBue/home-assistant-nas-card"});
console.info(`NAS Card v${NAS_CARD_VERSION}`);
