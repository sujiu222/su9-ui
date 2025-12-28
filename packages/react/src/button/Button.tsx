import type { HTMLAttributes } from 'react';

type ButtonProps = Omit<
  HTMLAttributes<HTMLButtonElement>,
  'type' | 'disabled'
> & {
  size?: ButtonSize;
  type?: ButtonType;
  disabled?: boolean;
};

export type ButtonSize = 'sm';
export type ButtonType = 'button';

export const Button = ({ type = 'button', ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      type={type}
    />
  );
};
