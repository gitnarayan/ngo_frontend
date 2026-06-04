import ProjectDetails from '@/components/Common/Projects/ProjectDetails';

export default async function Page({ params }) {
  // 🔥 Next.js 14 FIX
  const { id } = await params;

  console.log("SERVER PARAM ID:", id); // terminal me dikhega

  return <ProjectDetails id={id} />;
}
