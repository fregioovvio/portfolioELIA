import { createBrowserRouter } from 'react-router';
import { Hero } from '../components/Hero';
import { ProjectDetail } from '../components/ProjectDetail';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Hero,
  },
  {
    path: '/project/:id',
    Component: ProjectDetail,
  },
]);
