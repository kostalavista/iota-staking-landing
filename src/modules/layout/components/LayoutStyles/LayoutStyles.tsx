import { GlobalStyles } from '@mui/material';
import { ReactElement } from 'react';

export function LayoutStyles(): ReactElement {
  return (
    <GlobalStyles
      styles={{
        body: {
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          minWidth: 360,
        },

        main: {
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    />
  );
}
