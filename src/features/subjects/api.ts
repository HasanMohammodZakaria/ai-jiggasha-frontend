import { apiClient, apiGet, apiPatch, apiPost } from "../../lib/api/client";
import type {
  Subject,
  SubjectInput,
  SubjectResponse,
  SubjectsResponse,
} from "../../types/subject";

export async function listSubjects(): Promise<Subject[]> {
  const result = await apiGet<SubjectsResponse>("/subjects");
  return result.subjects;
}

export async function createSubject(input: SubjectInput): Promise<Subject> {
  const result = await apiPost<SubjectResponse>("/subjects", input);
  return result.subject;
}

export async function updateSubject(
  id: string,
  input: SubjectInput,
): Promise<Subject> {
  const result = await apiPatch<SubjectResponse>(`/subjects/${id}`, input);
  return result.subject;
}

/** Deleting a subject keeps its documents. */
export async function deleteSubject(id: string): Promise<void> {
  await apiClient.delete(`/subjects/${id}`);
}
