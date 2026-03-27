"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Field, FieldLabel} from "@/components/ui/field";
import { Input } from "@/components/ui/input";



export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === "admin" && password === "admin") {
          localStorage.setItem("username", username);
          router.push("/dashboard");
        } else {
          alert("Invalid username or password");
        }
    };

    return (
        <div className="bg-gray-100 flex flex-col items-center justify-center min-h-screen">
            <Field>
            <FieldLabel htmlFor="input-required">
              Required Field <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
            id="input-required" placeholder="This field is required" required /> 
            </Field>
        </div>
    );


}