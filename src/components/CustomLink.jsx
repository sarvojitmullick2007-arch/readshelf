import React from 'react';

/**
 * Simple wrapper to replace next/link.
 * Acts like a normal anchor element. For internal navigation a full page reload is acceptable.
 */
const Link = ({ href, children, ...props }) => {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
};

export default Link;
