import React from "react";
import { useMantineColorScheme } from "@mantine/core";
import { useLogoAssets } from "@editor/hooks/useLogoAssets";

interface WordmarkProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  alt?: string;
  muted?: boolean;
}

export function Wordmark({
  alt = "BB PDF Editor",
  muted = false,
  ...props
}: WordmarkProps) {
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";
  const { wordmark } = useLogoAssets();

  const src = isDark ? wordmark.white : muted ? wordmark.grey : wordmark.black;

  return <img src={src} alt={alt} {...props} />;
}
