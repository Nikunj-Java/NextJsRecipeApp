"use client";

import { useFormState } from "react-dom";
import { signupAction } from "../actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubmitButton } from "../SubmitButton";

const initialState = {
  errors: {},
};

export default function SignupPage() {
  const [state, formAction] = useFormState(
    signupAction,
    initialState
  );

  return (
    <Card className="max-w-md mx-auto mt-10">
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
      </CardHeader>

      <CardContent>
        <form action={formAction} className="space-y-4">
          <div>
            <Label>Email</Label>
            <Input name="email" type="email" />
            {state.errors?.email && (
              <p className="text-sm text-red-500">
                {state.errors.email[0]}
              </p>
            )}
          </div>

          <div>
            <Label>Password</Label>
            <Input name="password" type="password" />
            {state.errors?.password && (
              <p className="text-sm text-red-500">
                {state.errors.password[0]}
              </p>
            )}
          </div>

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
