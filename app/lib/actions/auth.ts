"use server";

import { redirect } from "next/navigation";
import { createClient } from "../supabase/auth";

type EstadoLogin = {
  error: string | null;
};

export async function login(prevState: EstadoLogin, formData: FormData): Promise<EstadoLogin> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "Correo o contraseña incorrectos." };
  }

  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
