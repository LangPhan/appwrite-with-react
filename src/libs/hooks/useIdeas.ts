import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  addIdea,
  listIdeas,
  removeIdea,
  type NewIdeaInput,
} from "../services/ideas";

const IDEAS_QUERY_KEY = [
  "ideas",
] as const;

type IdeasData = Awaited<
  ReturnType<typeof listIdeas>
>;

export function useIdeas() {
  const queryClient = useQueryClient();

  const ideasQuery = useQuery({
    queryKey: IDEAS_QUERY_KEY,
    queryFn: listIdeas,
  });

  const addIdeaMutation = useMutation({
    mutationFn: (
      payload: NewIdeaInput,
    ) => addIdea(payload),
    onSuccess: (newIdea) => {
      queryClient.setQueryData(
        IDEAS_QUERY_KEY,
        (
          currentIdeas:
            | IdeasData
            | undefined,
        ) =>
          currentIdeas
            ? [
                newIdea,
                ...currentIdeas,
              ].slice(0, 10)
            : [newIdea],
      );
    },
  });

  const removeIdeaMutation =
    useMutation({
      mutationFn: (ideaId: string) =>
        removeIdea(ideaId),
      onSuccess: (_, removedIdeaId) => {
        queryClient.setQueryData(
          IDEAS_QUERY_KEY,
          (
            currentIdeas:
              | IdeasData
              | undefined,
          ) =>
            currentIdeas?.filter(
              (idea) =>
                idea.$id !==
                removedIdeaId,
            ) ?? [],
        );
      },
    });

  return {
    ideas: ideasQuery.data ?? [],
    isIdeasLoading:
      ideasQuery.isLoading,
    addIdea:
      addIdeaMutation.mutateAsync,
    removeIdea:
      removeIdeaMutation.mutateAsync,
    isIdeasPending:
      addIdeaMutation.isPending ||
      removeIdeaMutation.isPending,
  };
}
