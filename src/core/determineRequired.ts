import { deconstructureZodType } from "./deconstructureZodType";
import type { ComponentProps } from "react";
import type { $ZodType } from "zod/v4/core";

export function determineRequired(schema: $ZodType): ComponentProps<"input">["required"] {
  const { type: schemaType, format, min, isOptional, isNullable } = deconstructureZodType(schema);
  if (schemaType === "string") {
    if (format) {
      return !isOptional && !isNullable;
    }
    if (typeof min !== "undefined") {
      return min > 0;
    }
    return false;
  }
  if (schemaType === "boolean") {
    return false;
  }
  return !isOptional;
}
