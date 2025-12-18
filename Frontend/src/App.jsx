import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Analyzer from "./Pages/Analyzer";
import History from "./Pages/History";
import Dashboard from "./Pages/Dashboard";
import Result from "./Pages/Result";
import Login from "./Pages/Login";
import Layout from "./Layout/Layout";

function App() {
  return (
    <Router>
      <Routes>

        

        
        <Route path="/" element={<Layout />}>
          <Route index element={<Analyzer />} />
          <Route path="history" element={<History />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="result/:username" element={<Result />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
