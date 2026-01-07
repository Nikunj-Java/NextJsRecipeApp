"use client";
import { useFormStatus } from "react-dom";  
import { Button } from "@/components/ui/button";

export function SubmitButton() {
    const {pending} = useFormStatus();
    return (
        <Button disabled={pending} className="w-full">
            {pending ? "Submitting..." : "Signup"}
        </Button>
    );
}
