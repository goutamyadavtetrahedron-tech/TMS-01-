import TrainingCourseDetailPage from "@/components/training/TrainingCourseDetailPage";

export default function Page({ params }) {
  return <TrainingCourseDetailPage slug={params.slug} />;
}
