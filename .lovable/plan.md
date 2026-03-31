
# Redesign des "Über die Akademie" Abschnitts

## Zusammenfassung

Der Abschnitt "Seit über 30 Jahren Ihr Partner für Gesundheitsbildung" wird grundlegend überarbeitet, um professioneller und strukturierter zu wirken. Die Hintergrundfarben werden mit dem Partners-Abschnitt getauscht und die Zertifizierungen werden mit Logo-Platzhaltern prominent dargestellt.

---

## Was wird geandert

### 1. Hintergrundfarben tauschen

| Abschnitt | Vorher | Nachher |
|-----------|--------|---------|
| TrustSection ("Über die Akademie") | `bg-muted/30` (helles Grau) | `bg-background` (Weiss) |
| PartnersSection | `bg-background` (Weiss) | `bg-muted/30` (helles Grau) |

### 2. Neues Layout fur TrustSection

Das aktuelle Design wird komplett uberarbeitet mit folgender Struktur:

```text
+------------------------------------------+
|  [Badge] Uber die Akademie               |
|                                          |
|  Headline + Beschreibungstext            |
|  [Button: Mehr uber uns]                 |
+------------------------------------------+
|                                          |
|  Stats-Leiste (horizontal, kompakt)      |
|  30+ | 150+ | 98% | 20.000+              |
|                                          |
+------------------------------------------+
|                                          |
|  Zertifizierungen mit Logo-Platzhaltern  |
|                                          |
|  +-------+  +-------+  +-------+  +-------+
|  | Logo  |  | Logo  |  | Logo  |  | Logo  |
|  | DKG   |  | ICW   |  | ZFU   |  | AZAV  |
|  +-------+  +-------+  +-------+  +-------+
|                                          |
+------------------------------------------+
```

### 3. Zertifizierungs-Karten (Neues Design)

- Grosse, rechteckige Logo-Platzhalter mit Rahmen
- Dezenter Hintergrund statt farbiger Akzente
- Hover-Effekt fur Interaktivitat
- Klarer Name und Beschreibung unter dem Logo

---

## Technische Details

### TrustSection.tsx

```text
Anderungen:
- Hintergrund: bg-muted/30 -> bg-background
- Stats-Bereich: Kompaktere horizontale Darstellung mit Trennlinien
- Zertifizierungen: Neue Kartenlayout mit Logo-Platzhalter
  - 80x60px Logo-Bereich mit border und bg-muted
  - Text "Logo" als Platzhalter
  - Hover: shadow-medium + leichte Y-Translation
  - Keine farbige border-top mehr
```

### PartnersSection.tsx

```text
Anderungen:
- Hintergrund: bg-background -> bg-muted/30
```

---

## Visueller Vergleich

### Zertifizierungs-Karten (Vorher vs. Nachher)

**Vorher:**
- Kleine runde Icons mit BadgeCheck
- Farbige border-top
- Kompaktes Design

**Nachher:**
- Grosse rechteckige Logo-Bereiche (bereit fur echte Logos)
- Weisser Hintergrund mit dezenter border
- Professioneller, cleaner Look
- Hover-Animation

---

## Betroffene Dateien

1. `src/components/TrustSection.tsx` - Komplette Uberarbeitung
2. `src/components/PartnersSection.tsx` - Hintergrundfarbe andern

