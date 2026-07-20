import { requireSession } from "@/lib/auth/session";
import { GalleryView } from "@/components/gallery/GalleryView";
import {
  REACTIONS,
  featuredProject,
  findStudentClass,
  listGalleryProjects,
  projectExtras,
} from "@/lib/data/queries";
import { deleteProject, publishProject, requestProjectReview } from "@/lib/data/actions-v03";
import {
  commentOnProject,
  featureProject,
  remixProject,
  setProjectReaction,
} from "@/lib/data/actions-v05";
import type { ProjectExtras } from "@/lib/data/queries";

export default async function GalleryPage() {
  const session = await requireSession();

  // listGalleryProjects already applies the visibility rule (published work the
  // viewer may see, plus the viewer's own drafts); splitting here keeps the
  // client component free of any authorisation reasoning.
  const projects = listGalleryProjects(session);

  // Reactions, teacher notes and remix attribution are read here, once, and
  // handed down as props. The gallery's client components never touch the query
  // layer themselves, so "who may see what" stays a server question.
  const extras: Record<string, ProjectExtras> = Object.fromEntries(
    projects.map((project) => [project.id, projectExtras(project.id, session.id)]),
  );

  // A student's featured project is their own class's. Staff have no
  // `class_students` row, so for them it's whichever featured project is
  // already in view — otherwise a teacher's own pick would be invisible to the
  // person who made it.
  const featured =
    featuredProject(findStudentClass(session.id)?.id) ??
    projects.find((project) => project.published && project.featured);

  return (
    <GalleryView
      published={projects.filter((p) => p.published)}
      drafts={projects.filter((p) => !p.published && p.student_id === session.id)}
      extras={extras}
      reactionOptions={REACTIONS}
      featuredId={featured?.id ?? null}
      viewerId={session.id}
      viewerRole={session.role}
      publishProject={publishProject}
      deleteProject={deleteProject}
      requestProjectReview={requestProjectReview}
      setProjectReaction={setProjectReaction}
      remixProject={remixProject}
      featureProject={featureProject}
      commentOnProject={commentOnProject}
    />
  );
}
