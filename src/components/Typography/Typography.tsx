"use client";
import MuiTypography, { TypographyProps as MuiTypographyProps } from '@mui/material/Typography';
import { forwardRef } from 'react';

type Size = 'h4' | 'h5' | 'body'| 'body5';
type Weight = 'semi-bold' | 'regular' | 'bold';
interface TypographyProps extends Omit<MuiTypographyProps, 'variant' | 'fontWeight'> {
  size?: Size;
  weight?: Weight;
}

const sizeMap: Record<Size, { variant: MuiTypographyProps['variant']; fontSize: string }> = {
  h4: { variant: 'h4', fontSize: '2.25rem' },
  h5: { variant: 'h5', fontSize: '1.5rem' },
  body: { variant: 'body1', fontSize: '1rem' },
  body5: { variant: 'body2', fontSize: '0.875rem' },
};

const weightMap: Record<Weight, number> = {
  'semi-bold': 600,
  regular: 400,
  bold: 700,
};



const Typography = forwardRef<HTMLDivElement, TypographyProps>(({ size = 'body', weight = 'regular', sx, ...props }, ref) => {
  const { variant, fontSize } = sizeMap[size];
  const fontWeight = weightMap[weight];

  return (
    <MuiTypography
      ref={ref}
      variant={variant}
      sx={{ fontSize, fontWeight, ...sx }}
      {...props}
    />
  );
});

Typography.displayName = 'Typography';
export default Typography;
export type { TypographyProps };