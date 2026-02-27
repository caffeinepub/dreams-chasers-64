import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useVerifyPassword() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({
      videoId,
      password,
    }: {
      videoId: bigint;
      password: string;
    }) => {
      if (!actor) throw new Error("No actor");
      const isValid = await actor.verifyPassword(videoId, password);
      return isValid;
    },
  });
}
