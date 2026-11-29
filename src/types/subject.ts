export type Subject = {
  id: string;
  name: string;
  description: string | null;
  documentCount: number;
  createdAt: string;
  updatedAt: string;
};

export type SubjectInput = {
  name: string;
  description?: string;
};

export type SubjectsResponse = { subjects: Subject[] };
export type SubjectResponse = { subject: Subject };
