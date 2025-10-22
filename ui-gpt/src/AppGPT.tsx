import { RouterProvider } from 'react-router-dom';
import { router } from './presentation/router/router';

export const AppGPT = () => {
  return <RouterProvider router={router} />;
};
