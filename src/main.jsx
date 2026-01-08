import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { BrowserRouter } from 'react-router-dom'
import { ChakraProvider } from '@chakra-ui/react'
import stores from './redux/stores.js'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={stores.store}>
    <PersistGate loading={null} persistor={stores.persistor}>
    <BrowserRouter>
      <ChakraProvider>
        <App />
      </ChakraProvider>
    </BrowserRouter>
    </PersistGate>
  </Provider>,
)
