"use server";

import { signupSchema } from "@/lib/schema";

export async function signupAction(prevState, formData) {
  const data = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = signupSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }

  await new Promise((r) => setTimeout(r, 2000)); // simulate delay

  console.log("User signed up:", result.data);

  return { success: true };
}

export async function likeRecipe(recipeId) {
  await new Promise((res)=>setTimeout(res,500));
  console.log(`Recipe ${recipeId} liked!`);
}