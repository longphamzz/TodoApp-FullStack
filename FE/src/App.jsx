import {Toaster,toast} from 'sonner';
import {BrowserRouter, Routes , Route} from 'react-router';
import Homepage from './Pages/Homepage';
import NotFound from './Pages/NotFound';



function App() {
 

  return (
    <>
     <Toaster richColors/>
     <BrowserRouter>

     <Routes>
        <Route  path='/' element={<Homepage/>}/>
        <Route  path='*' element={<NotFound/>}/>

     </Routes>

     </BrowserRouter>
    </>
  )
}

export default App
