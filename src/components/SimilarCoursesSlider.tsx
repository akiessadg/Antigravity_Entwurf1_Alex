import { CourseCard } from '@/components/CourseCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { motion } from 'framer-motion';

interface SimilarCourse {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  locations: string[];
  href: string;
}

interface SimilarCoursesSliderProps {
  courses: SimilarCourse[];
  currentCourseId?: string;
  color?: 'ausbildung' | 'weiterbildung' | 'hochschule' | 'anerkennung';
}


export const SimilarCoursesSlider = ({ 
  courses, 
  currentCourseId, 
  color = 'ausbildung' 
}: SimilarCoursesSliderProps) => {
  const filteredCourses = courses.filter(course => course.id !== currentCourseId);
  
  if (filteredCourses.length === 0) return null;
  
  return (
    <section className="py-16 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold">Das könnte Sie auch interessieren</h2>
        </motion.div>
        
        <Carousel
          opts={{ align: 'start', loop: true }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {filteredCourses.map((course, index) => (
              <CarouselItem key={course.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <CourseCard
                  title={course.title}
                  description={course.description}
                  image={course.image}
                  duration={course.duration}
                  locations={course.locations}
                  href={course.href}
                  color={color}
                  index={index}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-6">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};