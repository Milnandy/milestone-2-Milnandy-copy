import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";

import Layout from "./components/Layout";
import HomePage from "./components/HomePage";
import NumberGuessingGame from "./components/NumberGuessingGame";
import RockPaperScissorsGame from "./components/RockPaperScissorsGame";
import ClickerGame from "./components/ClickerGame";

const App = () => {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />

            <Route
              path="/components/NumberGuessingGame"
              element={<NumberGuessingGame />}
            />

            <Route
              path="/components/RockPaperScissorsGame"
              element={<RockPaperScissorsGame />}
            />

            <Route path="/components/ClickerGame" element={<ClickerGame />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
