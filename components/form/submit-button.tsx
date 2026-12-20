"use client";

import { LucideLoaderCircle } from "lucide-react";
import React, { cloneElement } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

type ButtonVariantProp = React.ComponentProps<typeof Button>;

type SubmitButtonProps = {
  label?: string;
  icon?: React.ReactElement<{ className?: string }, string>;
  variant?: ButtonVariantProp["variant"];
  size?: ButtonVariantProp["size"];
};

export const SubmitButton = ({
  label,
  icon,
  variant,
  size
}: SubmitButtonProps) => {
  const { pending } = useFormStatus();
  return (
    <Button disabled={pending} type="submit" variant={variant} size={size}>
      {pending ? (
        <LucideLoaderCircle className="h-4 w-4 animate-spin" />
      ) : icon ? (
        <>{cloneElement(icon, { className: "h-4 w-4" })}</>
      ) : null}
      {label}
    </Button>
  );
};
