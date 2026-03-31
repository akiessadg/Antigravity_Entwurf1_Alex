export interface Ausbildung {
  id: string;
  title: string;
  shortTitle: string;
  campus: string;
  beginn: string;
  verguetung: string;
  dauer: string;
  headline: string;
  description: string;
  seoDescription: string;
  highlights: string[];
  besonderheiten: string[];
  karriereAussichten: string;
  gehaltInfo: string;
  image: string;
  zugangsvoraussetzungen: string[];
  pruefungAbschluss: string;
  ausbildungInhalte?: string[];
  qualifikationen?: string[];
  kontakt: {
    campus: string;
    ansprechpartner: string;
    email: string;
    telefon: string;
  };
}

export const ausbildungen: Ausbildung[] = [
  {
    id: "pflegefachfrau-pflegefachmann",
    title: "Pflegefachfrau / Pflegefachmann",
    shortTitle: "Pflegefachfrau/-mann",
    campus: "Berlin-Buch, Eberswalde, Brieskow-Finkenheerd, Greifswald",
    beginn: "1. April (Berlin, Eberswalde) / 1. September (Greifswald) / 1. Oktober (alle außer GW)",
    verguetung: "Durch den Ausbildungsträger",
    dauer: "3 Jahre",
    headline: "Generalistische Pflegeausbildung mit Zukunft – Auf die Pflegepraxis gut vorbereitet",
    description: "Seit dem 01.01.2020 werden Pflegefachpersonen in Deutschland auf der Grundlage des Pflegeberufegesetzes generalistisch ausgebildet.",
    seoDescription: "Ausbildung Pflegefachfrau/Pflegefachmann in Berlin & Brandenburg | Generalistische Pflege nach Pflegeberufegesetz | EU-weit anerkannt",
    highlights: [
      "EU-weit anerkannter Abschluss nach Pflegeberufegesetz",
      "Kompetenzorientierte Ausbildung für komplexe Pflegesituationen",
      "2100 Stunden Theorie + 2500 Stunden Praxis",
      "Flexible Einsatzbereiche: Krankenhaus, Altenpflege, ambulante Pflege, Pädiatrie, Psychiatrie"
    ],
    besonderheiten: [
      "3-Lernorte-Konzept: Theorie, Training & Transfer (Skills-Labs), Praxis optimal verzahnt",
      "Skills-Labs mit realistischen Pflegesituationen",
      "Interprofessionelle Lehr-Lernarrangements mit anderen Gesundheitsberufen",
      "Zusatzqualifikationen: Basic Life Support und Kinaesthetics inklusive",
      "32 Mitgliedsunternehmen als Praxispartner"
    ],
    karriereAussichten: "Der Pflegeberuf zählt zu den krisensichersten Berufen überhaupt. Mit dem demografischen Wandel steigt der Bedarf an Pflegefachkräften kontinuierlich.",
    gehaltInfo: "Einstiegsgehalt: ca. 3.400 € brutto | Durchschnitt: 4.056 € brutto",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: [
      "Mittlerer Schulabschluss oder gleichwertiger Abschluss",
      "Oder: Berufsbildungsreife mit abgeschlossener Berufsausbildung",
      "Nachweis der gesundheitlichen Eignung"
    ],
    pruefungAbschluss: "Staatlich anerkannte/r Pflegefachfrau/-mann",
    kontakt: { campus: "Campus Berlin-Buch", ansprechpartner: "Frau J. Wiedemann", email: "pflege-berlin@gesundheit-akademie.de", telefon: "+49 30 94 03 06 193" }
  },
  {
    id: "pflegefachassistenz",
    title: "Pflegefachassistent:in",
    shortTitle: "Pflegefachassistenz",
    campus: "Berlin-Buch",
    beginn: "1. August 2026",
    verguetung: "Durch den Ausbildungsträger",
    dauer: "18 Monate",
    headline: "Schneller Einstieg in die Pflege – Pflegefachassistenz als Karrieresprungbrett",
    description: "Die neue bundeseinheitliche Pflegefachassistenz-Ausbildung ist Ihr idealer Einstieg in die Gesundheitsbranche.",
    seoDescription: "Pflegefachassistenz Ausbildung Berlin | 18 Monate bundeseinheitlich",
    highlights: [
      "Neue bundeseinheitliche Ausbildung ab 2026",
      "Schneller Berufseinstieg in nur 18 Monaten",
      "Eigenverantwortliche Tätigkeiten: Blutentnahme, Infusionen",
      "Sprungbrett zur Pflegefachkraft-Ausbildung"
    ],
    besonderheiten: [
      "3-Lernorte-Konzept: Theorie, Skill Center und Praxis",
      "Individuelles LernCoaching",
      "Sozialpädagogische Begleitung"
    ],
    karriereAussichten: "Die Pflegefachassistenz bietet optimale Aufstiegschancen.",
    gehaltInfo: "Einstiegsgehalt: ca. 2.400 € brutto",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Berufsbildungsreife", "Ausbildungsvertrag", "Sprachniveau B2"],
    pruefungAbschluss: "Pflegefachassistent:in",
    kontakt: { campus: "Campus Berlin-Buch", ansprechpartner: "Frau J. Wiedemann", email: "pflege-berlin@gesundheit-akademie.de", telefon: "+49 30 94 03 06 193" }
  },
  {
    id: "operationstechnische-assistenz",
    title: "Operationstechnische/r Assistent/in",
    shortTitle: "OTA",
    campus: "Berlin-Buch",
    beginn: "1. April / 1. Oktober",
    verguetung: "Durch den Ausbildungsträger",
    dauer: "3 Jahre",
    headline: "OTA-Ausbildung: Werden Sie unverzichtbar im OP-Team",
    description: "Als OTA sind Sie das Herzstück jeder Operation.",
    seoDescription: "OTA Ausbildung Berlin | Operationstechnische Assistenz",
    highlights: [
      "Durchschnittsgehalt 47.900 € jährlich",
      "Arbeit mit modernster Medizintechnik",
      "Hohe Nachfrage in Kliniken"
    ],
    besonderheiten: [
      "Hochmoderne OP-Simulationsräume",
      "Interprofessionelles Lernen mit ATA-Auszubildenden",
      "Praxiseinsätze in 32 Mitgliedskliniken"
    ],
    karriereAussichten: "OTAs sind auf dem Arbeitsmarkt äußerst gefragt.",
    gehaltInfo: "Einstiegsgehalt: ca. 3.200 € brutto | Durchschnitt: 3.990 € brutto",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Mittlerer Schulabschluss", "Gesundheitliche Eignung"],
    pruefungAbschluss: "Staatlich anerkannte/r OTA",
    kontakt: { campus: "Campus Berlin-Buch", ansprechpartner: "Frau Ä. Nagel", email: "ota@gesundheit-akademie.de", telefon: "+49 30 94030670" }
  },
  {
    id: "mtr-radiologie",
    title: "Medizinische:r Technologe:in für Radiologie",
    shortTitle: "MTR",
    campus: "Berlin-Buch",
    beginn: "1. Oktober",
    verguetung: "Durch die Akademie (1.190-1.350 Euro)",
    dauer: "3 Jahre",
    headline: "MTR-Ausbildung: Hightech-Diagnostik für die Medizin von morgen",
    description: "Als MTR beherrschen Sie die modernsten bildgebenden Verfahren.",
    seoDescription: "MTR Ausbildung Berlin | Medizinische Technologie Radiologie",
    highlights: [
      "Durchschnittsgehalt über 4.162 € monatlich",
      "Modernste Bildgebungstechnologie: CT, MRT, PET",
      "Wachsende Nachfrage"
    ],
    besonderheiten: [
      "Ausbildung am Gesundheitsstandort Berlin-Buch",
      "Modernste radiologische Geräte",
      "Vergütung durch die Akademie: 1.190-1.350 €"
    ],
    karriereAussichten: "Die Radiologie wächst schnell.",
    gehaltInfo: "Durchschnitt: 4.162 € brutto",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Realschulabschluss", "Gute naturwissenschaftliche Kenntnisse"],
    pruefungAbschluss: "Staatlich anerkannte:r MTR",
    kontakt: { campus: "Campus Berlin-Buch", ansprechpartner: "Frau A. Kuminowski", email: "mt-schule@gesundheit-akademie.de", telefon: "+49 30 94030681" }
  },
  {
    id: "physiotherapie",
    title: "Physiotherapeut/in",
    shortTitle: "Physiotherapie",
    campus: "Berlin-Buch",
    beginn: "1. Oktober",
    verguetung: "Durch die Akademie (1.190-1.350 Euro)",
    dauer: "3 Jahre",
    headline: "Physiotherapie-Ausbildung: Den Klienten ganzheitlich betrachten",
    description: "Physiotherapeut/innen behandeln Menschen mit Bewegungseinschränkungen.",
    seoDescription: "Physiotherapie Ausbildung Berlin | 3-Lernorte-Konzept",
    highlights: [
      "24.000 zusätzliche Therapeuten bis 2030 benötigt",
      "Vielfältige Einsatzbereiche",
      "Durchschnittsgehalt 3.067 € monatlich"
    ],
    besonderheiten: [
      "3-Lernorte-Konzept",
      "Hervorragend ausgestattete Therapie-Skill Center",
      "Vergütung durch die Akademie: 1.190-1.350 €"
    ],
    karriereAussichten: "Physiotherapeuten haben exzellente Karrierechancen.",
    gehaltInfo: "Durchschnitt: 3.067 € brutto",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Realschulabschluss", "Vollendung des 17. Lebensjahres"],
    pruefungAbschluss: "Staatlich anerkannte/r Physiotherapeut/in",
    kontakt: { campus: "Campus Berlin-Buch", ansprechpartner: "Frau E. Weinreich", email: "physiotherapie@gesundheit-akademie.de", telefon: "+49 30 94030633" }
  },
  {
    id: "ergotherapie",
    title: "Ergotherapeut:in",
    shortTitle: "Ergotherapie",
    campus: "Berlin-Buch",
    beginn: "1. April / 1. Oktober",
    verguetung: "Durch die Akademie (1.190-1.350 Euro)",
    dauer: "3 Jahre",
    headline: "Ergotherapie-Ausbildung: Teilhabe ermöglichen",
    description: "Ergotherapeut:innen unterstützen Menschen bei Alltagsaktivitäten.",
    seoDescription: "Ergotherapie Ausbildung Berlin | WFOT-anerkannt",
    highlights: [
      "WFOT-anerkannte Ausbildung – international gültig",
      "Einstiegsgehalt bis 3.051 € möglich",
      "Vielfältige Patientengruppen"
    ],
    besonderheiten: [
      "Eigene Ergotherapie-Werkstatt",
      "WFOT-Anerkennung",
      "Vergütung durch die Akademie: 1.190-1.350 €"
    ],
    karriereAussichten: "Ergotherapeuten arbeiten in Kliniken, Praxen, Schulen.",
    gehaltInfo: "Durchschnitt: 3.000 € brutto",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Abitur oder Realschulabschluss", "Vollendung des 17. Lebensjahres"],
    pruefungAbschluss: "Staatlich anerkannte/r Ergotherapeut/in",
    kontakt: { campus: "Campus Berlin-Buch", ansprechpartner: "Servicepoint", email: "ergotherapie@gesundheit-akademie.de", telefon: "+49 30 94030600" }
  },
  {
    id: "logopaedie",
    title: "Logopäde/in",
    shortTitle: "Logopädie",
    campus: "Eberswalde",
    beginn: "1. Oktober",
    verguetung: "Durch die Akademie (1.190-1.350 Euro)",
    dauer: "3 Jahre",
    headline: "Logopädie-Ausbildung: Sprache als Schlüssel zur Welt",
    description: "In Deutschland benötigen etwa eine Million Menschen logopädische Therapie.",
    seoDescription: "Logopädie Ausbildung Eberswalde",
    highlights: [
      "1 Million Menschen brauchen Logopädie",
      "Durchschnittsgehalt 3.204 € monatlich",
      "Vielfältiges Behandlungsspektrum"
    ],
    besonderheiten: [
      "Speziell ausgestattete Therapieräume",
      "Campus mit parkähnlicher Umgebung",
      "Vergütung durch die Akademie: 1.190-1.350 €"
    ],
    karriereAussichten: "Logopäden sind besonders in neurologischen Abteilungen gefragt.",
    gehaltInfo: "Durchschnitt: 3.204 € brutto",
    image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Abitur oder Mittlerer Schulabschluss", "Vollendung des 16. Lebensjahres"],
    pruefungAbschluss: "Staatlich anerkannte/r Logopäde/in",
    kontakt: { campus: "Campus Eberswalde", ansprechpartner: "Servicepoint", email: "logopaedie@gesundheit-akademie.de", telefon: "+49 3334 23152" }
  },
  {
    id: "notfallsanitaeter",
    title: "Notfallsanitäter:in",
    shortTitle: "Notfallsanitäter:in",
    campus: "Wildau / Eberswalde",
    beginn: "1. Oktober",
    verguetung: "Durch den Ausbildungsträger",
    dauer: "3 Jahre",
    headline: "Notfallsanitäter-Ausbildung: Den vollen Einsatz trainieren",
    description: "Notfallsanitäter betreuen eigenverantwortlich die notfallmedizinische Versorgung.",
    seoDescription: "Notfallsanitäter Ausbildung Berlin Brandenburg",
    highlights: [
      "Höchste Qualifikation im Rettungsdienst",
      "Vergütung nach TVöD",
      "Modernes Simulationstraining"
    ],
    besonderheiten: [
      "Hochmodernes Simulationszentrum",
      "Realitätsnahe Notfallszenarien",
      "Interprofessionelles Lernen"
    ],
    karriereAussichten: "Notfallsanitäter sind unverzichtbar für das Rettungswesen.",
    gehaltInfo: "Einstieg: ca. 2.900 € brutto",
    image: "https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Mittlerer Schulabschluss", "Gesundheitliche Eignung"],
    pruefungAbschluss: "Staatlich anerkannte/r Notfallsanitäter/in",
    kontakt: { campus: "Campus Wildau", ansprechpartner: "Frau J. Fabritius", email: "nfs-wildau@gesundheit-akademie.de", telefon: "+49 3375 251 720" }
  },
  {
    id: "anaesthesietechnische-assistenz",
    title: "Anästhesietechnische/r Assistent/in",
    shortTitle: "ATA",
    campus: "Berlin-Buch",
    beginn: "1. April",
    verguetung: "Durch den Ausbildungsträger",
    dauer: "3 Jahre",
    headline: "ATA-Ausbildung: Sicherheit für Patienten unter Narkose",
    description: "Als ATA sind Sie Experte für die sichere Narkose.",
    seoDescription: "ATA Ausbildung Berlin | Anästhesietechnische Assistenz",
    highlights: [
      "Spezialisierung auf Anästhesie",
      "Tarifgehalt nach TVöD-P",
      "Hohe Nachfrage"
    ],
    besonderheiten: [
      "Realistische Anästhesie-Simulationsräume",
      "Interprofessionelles Lernen mit OTA",
      "Modernste Anästhesie-Geräte"
    ],
    karriereAussichten: "ATA sind auf dem Arbeitsmarkt äußerst gefragt.",
    gehaltInfo: "Einstiegsgehalt: ca. 3.200 € brutto",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Mittlerer Schulabschluss", "Gesundheitliche Eignung"],
    pruefungAbschluss: "Staatlich anerkannte/r ATA",
    kontakt: { campus: "Campus Berlin-Buch", ansprechpartner: "Frau Ä. Nagel", email: "ata@gesundheit-akademie.de", telefon: "+49 30 94030670" }
  },
  {
    id: "altenpflegehilfe",
    title: "Altenpflegehilfe",
    shortTitle: "Altenpflegehilfe",
    campus: "Brieskow-Finkenheerd",
    beginn: "1. April / 1. Oktober",
    verguetung: "Durch den Ausbildungsträger",
    dauer: "1 Jahr",
    headline: "Altenpflegehilfe: Ihr schneller Einstieg in einen Beruf mit Herz",
    description: "In nur einem Jahr qualifizieren Sie sich für die Betreuung und Pflege älterer Menschen.",
    seoDescription: "Altenpflegehilfe Ausbildung Brandenburg | 1 Jahr",
    highlights: [
      "Kurze Ausbildungsdauer von nur 1 Jahr",
      "Idealer Einstieg für Quereinsteiger",
      "Hohe Nachfrage"
    ],
    besonderheiten: [
      "Praktisches Training im Skill Center",
      "Individuelles LernCoaching",
      "Direkter Anschluss an die Pflegefachkraft-Ausbildung"
    ],
    karriereAussichten: "Die Altenpflegehilfe bietet einen schnellen Berufseinstieg.",
    gehaltInfo: "Einstiegsgehalt: ca. 2.200 € brutto",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
    zugangsvoraussetzungen: ["Berufsbildungsreife", "Gesundheitliche Eignung"],
    pruefungAbschluss: "Altenpflegehelfer:in",
    kontakt: { campus: "Campus Brieskow-Finkenheerd", ansprechpartner: "Frau B. Schneider", email: "pflege-brieskow@gesundheit-akademie.de", telefon: "+49 33609 720680" }
  }
];
