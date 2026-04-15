import { BrowserRouter } from "react-router-dom";
import { Routes } from "./routes";
import { Providers } from "./providers";

function App() {
  return (
    <BrowserRouter>
      <Providers>
        <Routes />
      </Providers>
    </BrowserRouter>
  );
}

export default App;
