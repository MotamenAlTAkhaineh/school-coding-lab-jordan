import type { Metadata } from "next";
import { PlaygroundWorkspace } from "@/components/playground/PlaygroundWorkspace";
import { requireSession } from "@/lib/auth/session";
import { listSnippets } from "@/lib/data/queries";
import {
  deleteSnippet,
  publishProject,
  requestErrorDiagnosis,
  saveSnippet,
} from "@/lib/data/actions-v03";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("playground.title"), description: t("playground.subtitle") };
}

export default async function PlaygroundPage() {
  const session = await requireSession();

  return (
    <PlaygroundWorkspace
      snippets={listSnippets(session.id)}
      saveSnippet={saveSnippet}
      deleteSnippet={deleteSnippet}
      publishProject={publishProject}
      requestErrorDiagnosis={requestErrorDiagnosis}
    />
  );
}
