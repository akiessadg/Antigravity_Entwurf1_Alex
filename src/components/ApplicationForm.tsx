import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

interface ApplicationFormProps {
  locations?: string[];
  startDates?: string[];
}

export const ApplicationForm = ({ 
  locations = ['Berlin-Buch', 'Eberswalde', 'Wildau', 'Brieskow-Finkenheerd', 'Greifswald'],
  startDates = ['01.04.2026', '01.10.2026'],
}: ApplicationFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) {
      toast.error('Bitte stimmen Sie der Datenschutzerklärung zu.');
      return;
    }
    setIsSubmitting(true);
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Ihre Bewerbung wurde erfolgreich gesendet!');
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12 space-y-4"
      >
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-success" />
        </div>
        <h3 className="text-xl font-bold">Vielen Dank für Ihre Bewerbung!</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Wir haben Ihre Unterlagen erhalten und melden uns innerhalb von 5 Werktagen bei Ihnen.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Info */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">Vorname *</Label>
          <Input id="firstName" name="firstName" required placeholder="Max" maxLength={100} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Nachname *</Label>
          <Input id="lastName" name="lastName" required placeholder="Mustermann" maxLength={100} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">E-Mail-Adresse *</Label>
          <Input id="email" name="email" type="email" required placeholder="max@beispiel.de" maxLength={255} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Telefonnummer</Label>
          <Input id="phone" name="phone" type="tel" placeholder="+49 123 456789" maxLength={30} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location">Bevorzugter Standort *</Label>
          <Select name="location" required>
            <SelectTrigger id="location">
              <SelectValue placeholder="Standort wählen" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>{loc}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="startDate">Gewünschter Starttermin *</Label>
          <Select name="startDate" required>
            <SelectTrigger id="startDate">
              <SelectValue placeholder="Termin wählen" />
            </SelectTrigger>
            <SelectContent>
              {startDates.map((date) => (
                <SelectItem key={date} value={date}>{date}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="education">Höchster Schulabschluss *</Label>
        <Select name="education" required>
          <SelectTrigger id="education">
            <SelectValue placeholder="Abschluss wählen" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="msa">Mittlerer Schulabschluss (MSA)</SelectItem>
            <SelectItem value="abitur">Abitur / Fachabitur</SelectItem>
            <SelectItem value="hauptschule-berufsausbildung">Hauptschulabschluss + Berufsausbildung</SelectItem>
            <SelectItem value="hauptschule-pflege">Hauptschulabschluss + Pflegehelferausbildung</SelectItem>
            <SelectItem value="sonstige">Sonstiges</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Anmerkungen / Motivation</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Erzählen Sie uns, warum Sie sich für die Pflegeausbildung interessieren..."
          rows={4}
          maxLength={1000}
        />
      </div>

      {/* Consent */}
      <div className="flex items-start gap-3">
        <Checkbox
          id="consent"
          checked={consent}
          onCheckedChange={(checked) => setConsent(checked === true)}
        />
        <Label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
          Ich stimme der Verarbeitung meiner personenbezogenen Daten gemäß der{' '}
          <a href="/datenschutz" className="text-primary hover:underline">Datenschutzerklärung</a>{' '}
          zu. *
        </Label>
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Wird gesendet...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Bewerbung absenden
          </>
        )}
      </Button>
    </form>
  );
};
