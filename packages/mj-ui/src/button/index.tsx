import React from 'react';
import { Button as AntdButton, ButtonProps as AntdButtonProps } from 'antd';
import classNames from 'classnames';

export type ButtonProps = AntdButtonProps;

export const Button: React.FC<ButtonProps> = ({
  className,
  type = 'primary',
  ...props
}) => {
  return (
    <AntdButton
      type={type}
      className={classNames('mj-button', className)}
      {...props}
    />
  );
};
