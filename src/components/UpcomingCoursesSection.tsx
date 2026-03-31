import { motion } from 'framer-motion';
import { GraduationCap, Handshake, BookOpen, MapPin, Users } from 'lucide-react';

const stats = [
  { icon: GraduationCap, value: '20.000+', label: 'Absolventen' },
  { icon: Users, value: '28', label: 'Mitglieder' },
  { icon: Handshake, value: '200+', label: 'Partner' },
  { icon: BookOpen, value: '80+', label: 'Bildungsangebote' },
  { icon: MapPin, value: '5', label: 'Standorte' },
];

export const UpcomingCoursesSection = () => {
  return (
    <section className="relative py-4 md:py-6 bg-gradient-to-r from-[hsl(207_80%_28%)] to-primary overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-[10%] w-32 h-32 bg-white/5 rotate-45" />
        <div className="absolute bottom-0 left-[5%] w-24 h-24 bg-white/5 -rotate-12" />
      </div>

      <div className="container relative">
        {/* Mobile: compact text-only layout, 3 top + 2 bottom centered */}
        <div className="sm:hidden py-2">
          <div className="flex justify-center gap-6 mb-3">
            {stats.slice(0, 3).map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="text-center min-w-[80px]"
              >
                <p className="text-white font-extrabold text-lg leading-none">{stat.value}</p>
                <p className="text-white/60 text-[10px] font-semibold uppercase tracking-widest mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-center gap-8">
            {stats.slice(3).map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 3) * 0.08 }}
                className="text-center min-w-[80px]"
              >
                <p className="text-white font-extrabold text-lg leading-none">{stat.value}</p>
                <p className="text-white/60 text-[10px] font-semibold uppercase tracking-widest mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SM+: layout with icons */}
        <div className="hidden sm:flex items-center justify-center gap-6 flex-wrap md:gap-10 lg:gap-16 xl:gap-24">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/15 shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg leading-tight">{stat.value}</p>
                  <p className="text-white/70 text-sm">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
