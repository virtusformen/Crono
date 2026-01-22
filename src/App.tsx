import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { VirtusApp } from "./components/virtus/VirtusApp";
import { Spinner } from "./components/ui/spinner";

function App() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Spinner className="w-8 h-8 text-primary" />
      </div>
    }>
      <Routes>
        <Route path="/*" element={<VirtusApp />} />
      </Routes>
    </Suspense>
  );
}

export default App;
