import { Landing } from "@/components/landing/Landing";
import { signInAsDemo } from "@/lib/auth/actions";

export default function HomePage() {
  // The "Try student demo" CTA signs the visitor straight into the student
  // account — a principal should be inside the product in one click, not filling
  // in a form first.
  async function tryStudentDemo() {
    "use server";
    await signInAsDemo("student");
  }

  return <Landing tryStudentDemo={tryStudentDemo} />;
}
