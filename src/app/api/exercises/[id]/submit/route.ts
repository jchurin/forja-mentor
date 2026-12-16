import { handleExercise } from "@/server/exercise-api";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  return handleExercise(req, (await params).id, "submit");
}
