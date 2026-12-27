"use client";

import { DirectionProvider as BaseDirectionProvider, useDirection as baseUseDirection } from "@base-ui/react/direction-provider";
import type { ComponentProps } from "react";

export type Direction = "ltr" | "rtl";

export function DirectionProvider(props: ComponentProps<typeof BaseDirectionProvider>) {
  return <BaseDirectionProvider {...props} />;
}

export const useDirection = baseUseDirection;
