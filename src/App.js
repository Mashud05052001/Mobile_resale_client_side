import { router } from './Routes/routes'
import { RouterProvider } from 'react-router-dom';

function App() {
  return (
    <div className='min-h-screen bg-base-200 text-base-content'>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
