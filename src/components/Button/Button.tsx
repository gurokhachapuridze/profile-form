"use client";
import Muibutton, { ButtonProps as MuiButtonProps } from '@mui/material/Button';
import { type SxProps, type Theme } from '@mui/material/styles';
import{ forwardRef} from 'react';


type CustomVariant = 'primary' | 'secondary' | 'ghost';
interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: CustomVariant;
}


const variantConfig: Record<CustomVariant, {muiVariant: MuiButtonProps['variant'], color?: MuiButtonProps['color'], sx?: SxProps<Theme>}> = {
  primary: {
    muiVariant: 'contained',
    color: 'primary',
  },
  secondary: {
   muiVariant: 'contained',
   sx: {   backgroundColor: 'grey.800',   color: 'grey.100',   '&:hover': {     backgroundColor: 'grey.700',   }, },
  },
  ghost: {
     muiVariant: 'contained',
     color: 'primary',
  },
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = 'primary', sx, ...props }, ref) => {
  const { muiVariant, color, sx: variantSx } = variantConfig[variant];

  return (
    <Muibutton
      ref={ref}
      variant={muiVariant}
      color={color}
      sx={[
        ...(Array.isArray(sx) ? sx : [sx]),
        ...(Array.isArray(variantSx) ? variantSx : [variantSx]),
      ]}
      {...props}
    />
  );
});

Button.displayName = 'Button';
export default Button;
export type { ButtonProps };