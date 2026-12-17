import React from "react";

export type ConversionStage = "chat" | "guide" | "checkout";

export interface FeatureCardProps {
  /** Feature headline displayed centered below the visual */
  title: string;
  /** Concise description displayed below the subtle divider */
  description: string;
  /** Coded tactile illustration component */
  visual?: React.ReactNode;
  /**
   * Optional static image URL if you want to use an exported PNG/WebP/SVG
   * for any card instead of a coded visual.
   */
  imageSrc?: string;
  imageAlt?: string;
}
