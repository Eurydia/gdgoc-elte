import type { LinkProps } from '@mui/material'
import { Link } from '@mui/material'
import type { LinkComponent } from '@tanstack/react-router'
import { createLink } from '@tanstack/react-router'
import React from 'react'

const MUILinkComponent = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (props, ref) => (
    <Link
      ref={ref}
      {...props}
      color="textPrimary"
      sx={{ cursor: 'pointer', ...props.sx }}
    />
  ),
)

const CreatedLinkComponent = createLink(MUILinkComponent)

export const StyledLink: LinkComponent<typeof MUILinkComponent> = (props) => {
  return <CreatedLinkComponent preload={'intent'} {...props} />
}
