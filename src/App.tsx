
import './App.css';

import 'react-toastify/dist/ReactToastify.css';
import {  RouterProvider } from 'react-router-dom';

import {Provider} from "react-redux";
import {HeroUIProvider, ToastProvider} from '@heroui/react'
import AllRoutes from './components/Routes';
import { PersistGate } from "redux-persist/integration/react";
import { MyStore, persistedStore } from './Redux/Store';
import AutoRefreshToken from './components/Auth/RefreshToken';

const App=()=> {
  return (
    <>
   
   
      
      <Provider store={MyStore}>
      <PersistGate persistor={persistedStore}>
      <AutoRefreshToken />


      <HeroUIProvider>
      <ToastProvider placement="top-left"/>
 
   <RouterProvider router={AllRoutes} />
  
      </HeroUIProvider>
   
      </PersistGate>
   
    </Provider>

     
    </>
  );
}

export default App;
