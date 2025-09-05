"use client";

import React from "react";
import Image from "next/image";

type IconName = "edit" | "delete" | "search";

type Props = {
  name: IconName;
  className?: string;
  width?: number;
  height?: number;
};

export default function Icon({ name, className, width = 16, height = 16 }: Props) {
  const iconPath = `/icons/${name}.svg`;
  
  return (
    <Image 
      src={iconPath} 
      alt={`${name} icon`}
      width={width} 
      height={height}
      className={className}
    />
  );
}
