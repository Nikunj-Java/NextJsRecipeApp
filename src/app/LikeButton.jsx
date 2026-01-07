"use client";

import { useOptimistic, useTransition } from "react";
import { likeRecipe } from "./actions";

export default function LikeButton({ initialLikes, setLikes, recipeId }) {
  const [isPending, startTransition] = useTransition();

  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    initialLikes,
    (state) => state + 1,
  );

  function handleLike() {
    startTransition(async () => {
      addOptimisticLike();        // optimistic UI update
      await likeRecipe(recipeId); // server action
      setLikes((prev) => prev + 1); // update parent state
    });
  }

  return (
    <button onClick={handleLike} >
       ❤️ {optimisticLikes}
    </button>
  );
}
