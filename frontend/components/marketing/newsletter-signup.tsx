"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// No newsletter/email-marketing module exists yet (not in docs/ROADMAP.md).
// Don't collect an email with nothing real behind it — same honesty pattern
// as ProductDetailActions' "add to cart" toast.
function NewsletterSignup() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.info("Nosso clube de novidades chega em breve.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <Input
        type="email"
        required
        placeholder="Seu melhor e-mail"
        aria-label="E-mail"
        className="flex-1 border-primary-50/30 bg-transparent text-primary-50 placeholder:text-primary-50/60 focus-visible:border-primary-50"
      />
      <Button type="submit" variant="secondary" className="shrink-0 bg-primary-50 text-primary-900 hover:bg-primary-100">
        Quero receber novidades
      </Button>
    </form>
  );
}

export { NewsletterSignup };
