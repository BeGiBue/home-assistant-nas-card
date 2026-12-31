<p align="center">
  <img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-nas-card/main/images/nas-card-logo-160.png" alt="NAS Card" width="160">
</p>

# NAS Card

**English** | [Deutsch](https://github.com/BeGiBue/home-assistant-nas-card#deutsch)

## English

Home Assistant card for NAS systems. It shows up to 4 volumes and 8 drives. You select the entities in the visual editor, for example those of the Synology DSM integration.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-nas-card/main/screenshots/nas-card-normal-350-light.png" width="350" alt="NAS Card in normal operation, 350 px wide, light theme">

The card follows the language of Home Assistant: English, French, German, Italian, Portuguese, Spanish and Ukrainian. All other languages show English.

### Requirements

- Home Assistant with custom card support and the assigned entities. The card does not set up the device integration itself.
- Actions run with the signed-in user's permissions. The card does not replace NAS monitoring.

### Installation

1. Open the card in the Marketplace and install it:

   [![Open in the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-nas-card&category=plugin)

   Without the button: go to Settings → Marketplace and search for "NAS Card". Before Home Assistant 2026.11 the same button opens HACS.
2. Reload the browser. The Marketplace adds the dashboard resource itself. If you manage resources in YAML, add the line shown in the install dialog.
3. Edit the dashboard, select "Add card" and choose "NAS Card".

### Settings

- **Volumes and drives:** Each has its own section with title and entities. Whatever has no entity does not appear in the card. Exception: if the default entity (`sensor.diskstation_…`) exists, the card still uses it.
- **Reboot and shut down:** You can hide each button. This only affects the card: anyone who may use the entities can still reach them elsewhere in Home Assistant.
- **Last boot:** The Synology DSM integration creates this sensor disabled. Enable it before you select it in the card.

Independent community project. Synology and Home Assistant are not affiliated with it and have neither endorsed nor published it. Synology and DiskStation are trademarks of their respective owners. License: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-nas-card/blob/main/LICENSE).

## Deutsch

[English](https://github.com/BeGiBue/home-assistant-nas-card#english) | **Deutsch**

Home-Assistant-Karte für NAS-Systeme. Sie zeigt bis zu 4 Volumes und 8 Laufwerke. Die Entitäten wählst du im grafischen Editor aus, zum Beispiel die der Integration Synology DSM.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-nas-card/main/screenshots/nas-card-normal-350-light.png" width="350" alt="NAS Card im Normalbetrieb, 350 px breit, helles Theme">

Die Karte folgt der Sprache von Home Assistant: Deutsch, Englisch, Französisch, Italienisch, Portugiesisch, Spanisch und Ukrainisch. Bei allen anderen Sprachen erscheint sie auf Englisch.

### Voraussetzungen

- Home Assistant mit Custom-Card-Unterstützung und die zugeordneten Entitäten. Die Karte richtet die Geräteintegration nicht selbst ein.
- Aktionen laufen mit den Rechten des angemeldeten Benutzers. Die Karte ersetzt keine NAS-Überwachung.

### Installation

1. Karte im Marketplace öffnen und installieren:

   [![Im Marketplace öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-nas-card&category=plugin)

   Ohne Button: Einstellungen → Marketplace, nach „NAS Card“ suchen. Vor Home Assistant 2026.11 führt derselbe Button zu HACS.
2. Browser neu laden. Die Dashboard-Ressource trägt der Marketplace selbst ein. Wer Ressourcen in YAML pflegt, ergänzt die Zeile aus dem Installationsdialog.
3. Dashboard bearbeiten, „Karte hinzufügen“ und „NAS Card“ wählen.

### Einstellungen

- **Volumes und Laufwerke:** Jedes hat einen eigenen Abschnitt mit Titel und Entitäten. Was keine Entität hat, erscheint nicht in der Karte. Ausnahme: Gibt es die voreingestellte Entität (`sensor.diskstation_…`), nutzt die Karte sie weiterhin.
- **Neustart und Herunterfahren:** Beide Schaltflächen lassen sich einzeln ausblenden. Das wirkt nur in der Karte: Wer die Entitäten bedienen darf, erreicht sie in Home Assistant weiterhin an anderer Stelle.
- **Letzter Start:** Die Integration Synology DSM legt diesen Sensor deaktiviert an. Aktiviere ihn, bevor du ihn in der Karte auswählst.

Unabhängiges Community-Projekt ohne Verbindung zu Synology oder Home Assistant. Beide haben es weder unterstützt noch herausgegeben. Synology und DiskStation sind Marken ihrer jeweiligen Rechteinhaber. Lizenz: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-nas-card/blob/main/LICENSE).
