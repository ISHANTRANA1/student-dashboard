import { getCourses } from '@/lib/data';
import BentoGrid from './BentoGrid';

// This is a React Server Component — runs only on the server
export default async function CoursesSection() {
  const { data: courses, error } = await getCourses();

  return <BentoGrid courses={courses} error={error} />;
}
