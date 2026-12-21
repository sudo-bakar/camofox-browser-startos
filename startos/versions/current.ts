import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.19.0:0',
  releaseNotes: {
    en_US: `Wraps upstream camofox-browser v1.19.0; API access requires a generated bearer key.

**Upstream changes** ([release notes](https://github.com/jo-inc/camofox-browser/releases))

- Expanded browser tools and endpoints, with more reliable tab and session handling under load.
- Direct sessions no longer default to a San Francisco location, en-US locale, or Los Angeles timezone.
- Aligned the bundled Camoufox browser with the version camoufox-js expects and cleared dependency advisories.

**StartOS package**

- The bearer key is required on every address published for the API interface, including /health on plain-HTTP addresses; in-container readiness remains unauthenticated.
- Readiness requires a 2xx /health response.`,
    es_ES: `Envuelve camofox-browser v1.19.0 de upstream; el acceso a la API requiere una clave bearer generada.

**Cambios de upstream** ([notas de la versión](https://github.com/jo-inc/camofox-browser/releases))

- Herramientas y endpoints del navegador ampliados, con un manejo de pestañas y sesiones más fiable bajo carga.
- Las sesiones directas ya no usan por defecto ubicación en San Francisco, idioma en-US ni zona horaria de Los Ángeles.
- Navegador Camoufox incluido alineado con la versión que espera camoufox-js y avisos de dependencias resueltos.

**Paquete de StartOS**

- La clave bearer es obligatoria en toda dirección publicada para la interfaz de la API, incluido /health en direcciones HTTP sin TLS; la comprobación de disponibilidad interna sigue sin autenticación.
- La disponibilidad requiere una respuesta 2xx de /health.`,
    de_DE: `Bündelt upstream camofox-browser v1.19.0; API-Zugriff erfordert einen generierten Bearer-Schlüssel.

**Upstream-Änderungen** ([Release Notes](https://github.com/jo-inc/camofox-browser/releases))

- Erweiterte Browser-Werkzeuge und Endpunkte sowie zuverlässigere Tab- und Sitzungsverwaltung unter Last.
- Direkte Sitzungen verwenden standardmäßig weder Standort San Francisco noch Locale en-US oder Zeitzone Los Angeles.
- Gebündelter Camoufox-Browser an die von camoufox-js erwartete Version angeglichen und Abhängigkeitshinweise behoben.

**StartOS-Paket**

- Der Bearer-Schlüssel ist für jede für die API-Schnittstelle veröffentlichte Adresse erforderlich, einschließlich /health auf Klartext-HTTP-Adressen; die interne Bereitschaftsprüfung bleibt unauthentifiziert.
- Bereitschaft erfordert eine 2xx-Antwort von /health.`,
    pl_PL: `Opakowuje upstream camofox-browser v1.19.0; dostęp do API wymaga wygenerowanego klucza bearer.

**Zmiany upstream** ([informacje o wydaniu](https://github.com/jo-inc/camofox-browser/releases))

- Rozszerzone narzędzia i punkty końcowe przeglądarki oraz bardziej niezawodna obsługa kart i sesji pod obciążeniem.
- Sesje bezpośrednie nie domyślają się już lokalizacji San Francisco, języka en-US ani strefy czasu Los Angeles.
- Dołączona przeglądarka Camoufox dopasowana do wersji oczekiwanej przez camoufox-js i usunięte ostrzeżenia zależności.

**Pakiet StartOS**

- Klucz bearer jest wymagany na każdym adresie publikowanym dla interfejsu API, w tym /health na adresach HTTP bez TLS; wewnętrzne sprawdzanie gotowości pozostaje bez uwierzytelnienia.
- Gotowość wymaga odpowiedzi 2xx z /health.`,
    fr_FR: `Empaquette camofox-browser v1.19.0 en amont ; l’accès API requiert une clé bearer générée.

**Modifications en amont** ([notes de version](https://github.com/jo-inc/camofox-browser/releases))

- Outils et points de terminaison du navigateur élargis, avec une gestion des onglets et des sessions plus fiable sous charge.
- Les sessions directes n’utilisent plus par défaut la localisation San Francisco, la langue en-US ni le fuseau horaire de Los Angeles.
- Navigateur Camoufox intégré aligné sur la version attendue par camoufox-js et alertes de dépendances résolues.

**Paquet StartOS**

- La clé bearer est requise sur toute adresse publiée pour l’interface API, y compris /health sur les adresses HTTP en clair ; la vérification interne de disponibilité reste sans authentification.
- La disponibilité exige une réponse 2xx de /health.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
