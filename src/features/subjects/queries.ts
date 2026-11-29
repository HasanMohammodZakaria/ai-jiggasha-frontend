import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "../../lib/api/query-keys";
import type { SubjectInput } from "../../types/subject";
import {
  createSubject,
  deleteSubject,
  listSubjects,
  updateSubject,
} from "./api";

export function useSubjects() {
  return useQuery({
    queryKey: queryKeys.subjects.all(),
    queryFn: listSubjects,
  });
}

export function useCreateSubject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: SubjectInput) => createSubject(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.subjects.all() }),
  });
}

export function useUpdateSubject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: SubjectInput }) =>
      updateSubject(id, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.subjects.all() }),
  });
}

/** Documents lose their subject and conversations scoped to it change, so those refetch too. */
export function useDeleteSubject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteSubject(id),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.subjects.all() }),
        queryClient.invalidateQueries({ queryKey: queryKeys.documents.all() }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.conversations.all(),
        }),
      ]),
  });
}
