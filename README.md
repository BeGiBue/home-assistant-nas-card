<p align="center">
  <img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-nas-card/main/images/nas-card-logo-160.png" alt="NAS Card" width="160">
</p>

# NAS Card

**English** | [Deutsch](https://github.com/BeGiBue/home-assistant-nas-card#deutsch)

## English

Home Assistant card for NAS systems. It is preconfigured for a Synology DS720+.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-nas-card/main/screenshots/nas-card-normal-350-light.png" width="350" alt="NAS Card in normal operation, 350 px wide, light theme">

The card uses German when Home Assistant is set to German and English otherwise.

### Requirements

- Home Assistant with custom card support and the assigned entities. The card does not set up the device integration itself.
- Actions run with the signed-in user's permissions. The card shows two drives and does not replace NAS monitoring.

### Installation

1. Open the card in the Marketplace and install it:

   [![Open in the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-nas-card&category=plugin)

   Without the button: go to Settings → Marketplace and search for "NAS Card". Before Home Assistant 2026.11 the same button opens HACS.
2. Reload the browser. The Marketplace adds the dashboard resource itself. If you manage resources in YAML, add the line shown in the install dialog.
3. Edit the dashboard, select "Add card" and choose "NAS Card".

Independent community project. Synology and Home Assistant are not affiliated with it and have neither endorsed nor published it. Synology and DiskStation are trademarks of their respective owners. License: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-nas-card/blob/main/LICENSE).

## Deutsch

[English](https://github.com/BeGiBue/home-assistant-nas-card#english) | **Deutsch**

Home-Assistant-Karte für NAS-Systeme. Sie ist für eine Synology DS720+ vorkonfiguriert.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-nas-card/main/screenshots/nas-card-normal-350-light.png" width="350" alt="NAS Card im Normalbetrieb, 350 px breit, helles Theme">

Ist Home Assistant auf Deutsch eingestellt, erscheint die Karte auf Deutsch. Sonst erscheint sie auf Englisch.

### Voraussetzungen

- Home Assistant mit Custom-Card-Unterstützung und die zugeordneten Entitäten. Die Karte richtet die Geräteintegration nicht selbst ein.
- Aktionen laufen mit den Rechten des angemeldeten Benutzers. Die Karte zeigt zwei Laufwerke und ersetzt keine NAS-Überwachung.

### Installation

1. Karte im Marketplace öffnen und installieren:

   [![Im Marketplace öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-nas-card&category=plugin)

   Ohne Button: Einstellungen → Marketplace, nach „NAS Card“ suchen. Vor Home Assistant 2026.11 führt derselbe Button zu HACS.
2. Browser neu laden. Die Dashboard-Ressource trägt der Marketplace selbst ein. Wer Ressourcen in YAML pflegt, ergänzt die Zeile aus dem Installationsdialog.
3. Dashboard bearbeiten, „Karte hinzufügen“ und „NAS Card“ wählen.

Unabhängiges Community-Projekt ohne Verbindung zu Synology oder Home Assistant. Beide haben es weder unterstützt noch herausgegeben. Synology und DiskStation sind Marken ihrer jeweiligen Rechteinhaber. Lizenz: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-nas-card/blob/main/LICENSE).
