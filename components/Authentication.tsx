"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Authentication() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registering, setRegistering] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    try {
      if (registering) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (!data.session) setMessage("Check your email to confirm your account, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main>
      <h1>mb-backlog</h1>
      <h2>{registering ? "Create an account" : "Sign in"}</h2>
      <form onSubmit={handleSubmit}>
        <p><label>Email <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label></p>
        <p><label>Password <input type="password" autoComplete={registering ? "new-password" : "current-password"} required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} /></label></p>
        {message && <p role="status">{message}</p>}
        <button type="submit" disabled={busy}>{registering ? "Sign up" : "Sign in"}</button>{" "}
        <button type="button" disabled={busy} onClick={() => { setRegistering(!registering); setMessage(""); }}>
          {registering ? "Already have an account? Sign in" : "Create an account"}
        </button>
      </form>
    </main>
  );
}
