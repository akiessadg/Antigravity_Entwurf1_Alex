import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, Linkedin, ExternalLink } from 'lucide-react';
import GeometricShapes from '@/components/GeometricShapes';

const socialFeedShapes = [
  { type: 'filled' as const, color: '335, 85%, 45%', width: 240, height: 190, rotate: -14, top: '-40px', left: '-80px', opacity: 0.08 },
  { type: 'outline' as const, color: '185, 100%, 45%', width: 280, height: 220, rotate: 10, top: '20%', right: '-100px', opacity: 0.07 },
  { type: 'filled' as const, color: '80, 100%, 40%', width: 200, height: 160, rotate: 20, bottom: '-20px', right: '15%', opacity: 0.07 },
  { type: 'filled' as const, color: '28, 100%, 55%', width: 180, height: 140, rotate: -22, bottom: '15%', left: '-60px', opacity: 0.06 },
  { type: 'outline' as const, color: '335, 85%, 45%', width: 260, height: 200, rotate: 8, top: '40%', left: '20%', opacity: 0.05 },
  { type: 'filled' as const, color: '195, 80%, 75%', width: 220, height: 170, rotate: -10, top: '5%', right: '10%', opacity: 0.07 },
  { type: 'filled' as const, color: '25, 90%, 80%', width: 150, height: 120, rotate: 18, bottom: '5%', left: '30%', opacity: 0.08 },
];

const socialPosts = [
  {
    platform: 'instagram',
    icon: Instagram,
    content: 'Einblick in den Praxistag unserer Pflegeauszubildenden 👩‍⚕️ #AusbildungmitHerz',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    link: '#',
  },
  {
    platform: 'facebook',
    icon: Facebook,
    content: '🎓 Herzlichen Glückwunsch an unsere Absolventen des Wundexperten-Kurses!',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=400&fit=crop',
    link: '#',
  },
  {
    platform: 'youtube',
    icon: Youtube,
    content: 'Neues Video: Ein Tag an der Akademie der Gesundheit',
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=400&fit=crop',
    link: '#',
  },
  {
    platform: 'linkedin',
    icon: Linkedin,
    content: 'Neue Partnerschaft mit der Charité für unser duales Studium! 🏥',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=400&fit=crop',
    link: '#',
  },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const SocialFeedSection = () => {
  return (
    <section className="relative py-20 lg:py-32 bg-background overflow-hidden" id="social">
      <GeometricShapes shapes={socialFeedShapes} />
      <div className="container relative z-[1]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Folge uns für <span className="text-primary">aktuelle Einblicke</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Bleib auf dem Laufenden und erlebe den Alltag an unserer Akademie.
          </p>
          
          <div className="flex justify-center gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label={social.label}
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialPosts.map((post, index) => (
            <motion.a
              key={index}
              href={post.link}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
            >
              <img
                src={post.image}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-between items-start">
                  <post.icon className="w-6 h-6 text-primary-foreground" />
                  <ExternalLink className="w-5 h-5 text-primary-foreground" />
                </div>
                <p className="text-primary-foreground text-sm font-medium line-clamp-3">
                  {post.content}
                </p>
              </div>

              <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
                <post.icon className="w-5 h-5 text-foreground" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialFeedSection;
