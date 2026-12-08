import React from 'react';
import type { SvgIconData } from '@/types/portfolio';

interface SvgIconProps {
  icon: SvgIconData;
  width?: number;
  height?: number;
  className?: string;
  ariaHidden?: boolean;
}

export function SvgIcon({
  icon,
  width = 20,
  height = 20,
  className,
  ariaHidden = true,
}: SvgIconProps) {
  return (
    <svg
      viewBox={icon.viewBox}
      width={width}
      height={height}
      fill={icon.fill ?? 'currentColor'}
      stroke={icon.stroke ?? 'currentColor'}
      strokeWidth={icon.strokeWidth ?? '0'}
      strokeLinecap={icon.strokeLinecap as React.SVGAttributes<SVGSVGElement>['strokeLinecap']}
      strokeLinejoin={icon.strokeLinejoin as React.SVGAttributes<SVGSVGElement>['strokeLinejoin']}
      className={className}
      aria-hidden={ariaHidden}
      role={ariaHidden ? undefined : 'img'}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      dangerouslySetInnerHTML={{ __html: icon.innerHtml }}
    />
  );
}
