import React from 'react';
import Svg, {Circle, Path, Rect, type SvgProps} from 'react-native-svg';

/**
 * StudyMate logo mark: a graduation cap on a deep-green disc.
 * Drawn in code so it needs no image file and stays sharp at any size.
 */
export const StudyMateMark: React.FC<SvgProps> = ({
  width = 112,
  height = 112,
  ...rest
}) => (
  <Svg width={width} height={height} viewBox="0 0 112 112" {...rest}>
    <Circle cx="56" cy="56" r="56" fill="#0B3D2E" />
    <Path d="M56 26 L98 45 L56 64 L14 45 Z" fill="#F2B705" />
    <Path
      d="M31 57 V75 C31 81 42 87 56 87 C70 87 81 81 81 75 V57 L56 68 Z"
      fill="#F2B705"
    />
    <Rect x="91" y="48" width="3.5" height="24" rx="1.75" fill="#F2B705" />
    <Circle cx="92.75" cy="76" r="4.5" fill="#F2B705" />
  </Svg>
);
