import { BrowserRouter } from "react-router-dom"
import MainRoutes from "./routes/routes"
import ToastProvider from "./context/data_provider"

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <MainRoutes/>
      </BrowserRouter>
    </ToastProvider>
  )
}

export default App
