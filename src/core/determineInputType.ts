import { deconstructureZodType } from "./deconstructureZodType";
import type { ComponentProps } from "react";
import type { $ZodType } from "zod/v4/core";

export function determineInputType(schema: $ZodType): ComponentProps<"input">["type"] {
  const { type: schemaType, format } = deconstructureZodType(schema);
  switch (schemaType) {
    case "string": {
      if (format === "email") return "email";
      if (format === "url") return "url";
      return "text";
    }
    case "number":
      return "number";
    default:
      return undefined;
  }
}
