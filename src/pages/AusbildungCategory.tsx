import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { CourseCard } from '@/components/CourseCard';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Import placeholder images
import ausbildungImg from '@/assets/training-ausbildung.jpg';
import coursePflege from '@/assets/course-pflegefachfrau.jpg';
import coursePflegeassistenz from '@/assets/course-pflegefachassistenz.jpg';
import coursePhysio from '@/assets/course-physiotherapie.jpg';
import courseErgo from '@/assets/course-ergotherapie.jpg';
import courseLogo from '@/assets/course-logopaedie.jpg';
import courseOta from '@/assets/course-ota.jpg';
import courseNotfall from '@/assets/course-notfallsanitaeter.jpg';
import courseAta from '@/assets/course-ata.jpg';

// Sample data for courses
const courses = [
  {
    id: 'pflegefachfrau-pflegefachmann',
    title: 'Pflegefachfrau/-mann',
    description: 'Die generalistische Ausbildung für alle Pflegebereiche mit EU-weiter Anerkennung.',
    image: coursePflege,
    duration: '3 Jahre',
    locations: ['Berlin-Buch', 'Eberswalde', 'Wildau', 'Brieskow', 'Greifswald'],
    startDates: ['01.04.2026', '01.10.2026'],
    tuitionFree: true,
    category: 'Pflege',
  },
  {
    id: 'pflegefachassistentin',
    title: 'Pflegefachassistent:in',
    description: 'Der kompakte Einstieg in die Pflegebranche mit direktem Patientenkontakt.',
    image: coursePflegeassistenz,
    duration: '1,5 Jahre',
    locations: ['Berlin-Buch', 'Greifswald'],
    startDates: ['01.04.2026'],
    tuitionFree: true,
    category: 'Pflege',
  },
  {
    id: 'physiotherapeutin',
    title: 'Physiotherapeut:in',
    description: 'Bewegungstherapie erlernen und Menschen helfen, ihre Mobilität zurückzugewinnen.',
    image: coursePhysio,
    duration: '3 Jahre',
    locations: ['Berlin-Buch', 'Eberswalde'],
    startDates: ['01.09.2026'],
    tuitionFree: true,
    category: 'Therapie',
  },
  {
    id: 'ergotherapeutin',
    title: 'Ergotherapeut:in',
    description: 'Menschen dabei unterstützen, ihre Handlungsfähigkeit im Alltag wiederzuerlangen.',
    image: courseErgo,
    duration: '3 Jahre',
    locations: ['Berlin-Buch'],
    startDates: ['01.09.2026'],
    tuitionFree: true,
    category: 'Therapie',
  },
  {
    id: 'logopaedin',
    title: 'Logopäde:in',
    description: 'Spezialisierung auf die Behandlung von Sprach-, Sprech- und Schluckstörungen.',
    image: courseLogo,
    duration: '3 Jahre',
    locations: ['Berlin-Buch'],
    startDates: ['01.10.2026'],
    tuitionFree: true,
    category: 'Therapie',
  },
  {
    id: 'ota',
    title: 'OTA (Operationstechnische Assistenz)',
    description: 'Assistenz bei chirurgischen Eingriffen im Herzstück des Krankenhauses.',
    image: courseOta,
    duration: '3 Jahre',
    locations: ['Berlin-Buch', 'Greifswald'],
    startDates: ['01.10.2026'],
    tuitionFree: true,
    category: 'Medizinisch-Technisch',
  },
  {
    id: 'notfallsanitaeterin',
    title: 'Notfallsanitäter:in',
    description: 'Die höchste nichtärztliche Qualifikation im Rettungsdienst erwerben.',
    image: courseNotfall,
    duration: '3 Jahre',
    locations: ['Berlin-Buch', 'Wildau'],
    startDates: ['01.04.2026', '01.10.2026'],
    tuitionFree: true,
    category: 'Rettungsdienst & Soziales',
  },
  {
    id: 'ata',
    title: 'Anästhesietechnische:r Assistent:in',
    description: 'Narkosevorbereitung und Patientenüberwachung während operativer Eingriffe.',
    image: courseAta,
    duration: '3 Jahre',
    locations: ['Berlin-Buch', 'Greifswald'],
    startDates: ['01.10.2026'],
    tuitionFree: true,
    category: 'Medizinisch-Technisch',
  },
];

const categories = ['Alle', 'Pflege', 'Therapie', 'Medizinisch-Technisch', 'Rettungsdienst & Soziales'];
const allLocations = ['Alle Standorte', 'Berlin-Buch', 'Eberswalde', 'Wildau', 'Brieskow', 'Greifswald'];
const durations = ['Alle Dauern', '1-2 Jahre', '3 Jahre'];

const AusbildungCategory = () => {
  const [selectedCategory, setSelectedCategory] = useState('Alle');
  const [selectedLocation, setSelectedLocation] = useState('Alle Standorte');
  const [selectedDuration, setSelectedDuration] = useState('Alle Dauern');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      // Category filter
      if (selectedCategory !== 'Alle' && course.category !== selectedCategory) {
        return false;
      }
      
      // Location filter
      if (selectedLocation !== 'Alle Standorte' && !course.locations.includes(selectedLocation)) {
        return false;
      }
      
      // Duration filter
      if (selectedDuration !== 'Alle Dauern') {
        if (selectedDuration === '1-2 Jahre') {
          if (!course.duration.includes('1,5') && !course.duration.includes('2')) {
            return false;
          }
        } else if (selectedDuration === '3 Jahre') {
          if (!course.duration.includes('3')) {
            return false;
          }
        }
      }
      
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          course.title.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query)
        );
      }
      
      return true;
    });
  }, [selectedCategory, selectedLocation, selectedDuration, searchQuery]);

  const hasActiveFilters = selectedCategory !== 'Alle' || selectedLocation !== 'Alle Standorte' || selectedDuration !== 'Alle Dauern' || searchQuery;

  const resetFilters = () => {
    setSelectedCategory('Alle');
    setSelectedLocation('Alle Standorte');
    setSelectedDuration('Alle Dauern');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Page Header with Background Image */}
        <PageHeader
          title="Ausbildung"
          subtitle="Starte deine Karriere mit einer staatlich anerkannten Ausbildung in zukunftssicheren Gesundheitsberufen. Alle unsere Ausbildungen sind schulgeldfrei."
          breadcrumbs={[
            { label: 'Startseite', href: '/' },
            { label: 'Ausbildung' },
          ]}
          color="ausbildung"
          backgroundImage={ausbildungImg}
          showImage={true}
        />

        {/* Filter Section with accent color */}
        <section className="py-8 bg-ausbildung-light">
          <div className="container">
            <div className="flex flex-col gap-4">
              {/* Filter Row */}
              <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
                <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                  <span className="font-medium">Filter:</span>
                </div>
                
                <div className="flex flex-wrap gap-3 flex-1">
                  {/* Category Dropdown */}
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[180px] rounded-full bg-background border-border text-foreground">
                      <SelectValue placeholder="Kategorie" />
                    </SelectTrigger>
                    <SelectContent className="bg-ausbildung-light border-border/50 shadow-medium">
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {/* Location Dropdown */}
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger className="w-[180px] rounded-full bg-background border-border text-foreground">
                      <SelectValue placeholder="Standort" />
                    </SelectTrigger>
                    <SelectContent className="bg-ausbildung-light border-border/50 shadow-medium">
                      {allLocations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {/* Duration Dropdown */}
                  <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                    <SelectTrigger className="w-[160px] rounded-full bg-background border-border text-foreground">
                      <SelectValue placeholder="Dauer" />
                    </SelectTrigger>
                    <SelectContent className="bg-ausbildung-light border-border/50 shadow-medium">
                      {durations.map((duration) => (
                        <SelectItem key={duration} value={duration}>
                          {duration}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Reset Filters */}
                  {hasActiveFilters && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={resetFilters}
                        className="rounded-full border-destructive/30 bg-background text-destructive hover:bg-destructive/10 hover:text-destructive gap-1.5"
                      >
                        <X className="w-3.5 h-3.5" />
                        Alle Filter löschen
                      </Button>
                    </motion.div>
                  )}
                </div>
                
                {/* Search */}
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Ausbildung suchen..." 
                    className="pl-10 rounded-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Results Count */}
              <div className="text-sm text-muted-foreground">
                {filteredCourses.length} {filteredCourses.length === 1 ? 'Ausbildung' : 'Ausbildungen'} gefunden
              </div>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-20 lg:py-28">
          <div className="container">
            {filteredCourses.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course, index) => (
                  <CourseCard
                    key={course.id}
                    title={course.title}
                    description={course.description}
                    image={course.image}
                    duration={course.duration}
                    locations={course.locations}
                    startDates={course.startDates}
                    tuitionFree={course.tuitionFree}
                    href={`/ausbildung/${course.id}`}
                    color="ausbildung"
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg mb-4">
                  Keine Ausbildungen gefunden, die Ihren Filterkriterien entsprechen.
                </p>
                <Button variant="outline" onClick={resetFilters}>
                  Alle Filter zurücksetzen
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-20 overflow-hidden bg-muted/30">
          {/* Geometric pattern background inspired by brand design */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Large colored blocks */}
            <div className="absolute -top-16 -left-10 w-72 h-72 bg-ausbildung/90 rotate-12" />
            <div className="absolute top-8 left-40 w-56 h-56 bg-weiterbildung/85 -rotate-6" />
            <div className="absolute -top-20 right-0 w-80 h-64 bg-ausbildung/20 rotate-3" />
            <div className="absolute top-1/3 right-[5%] w-64 h-64 bg-anerkennung/85 -rotate-12" />
            <div className="absolute -bottom-10 left-[20%] w-72 h-56 bg-hochschule/90 rotate-6" />
            <div className="absolute -bottom-16 -right-10 w-60 h-60 bg-anerkennung/30 rotate-12" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-hochschule/25 -rotate-3" />
            
            {/* Outline squares for depth */}
            <div className="absolute top-20 left-[15%] w-48 h-48 border-2 border-anerkennung/30 rotate-6" />
            <div className="absolute top-[40%] right-[15%] w-40 h-40 border-2 border-ausbildung/20 -rotate-12" />
            <div className="absolute bottom-16 left-[40%] w-36 h-36 border-2 border-weiterbildung/25 rotate-3" />
            
            {/* White overlay for readability */}
            <div className="absolute inset-0 bg-white/60" />
          </div>
          
          <div className="container relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Bereit, mit uns in die Zukunft zu starten?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Bewerben Sie sich jetzt für einen unserer Ausbildungsplätze oder vereinbaren Sie einen Beratungstermin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/bewerbung">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-[hsl(207_80%_45%)] text-primary-foreground hover:shadow-colored group">
                    Jetzt bewerben
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <a href="/kontakt">
                  <Button size="lg" variant="outline" className="bg-gradient-to-r from-white to-[hsl(207_40%_97%)] border-primary text-primary hover:shadow-lg group">
                    Beratungstermin vereinbaren
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default AusbildungCategory;