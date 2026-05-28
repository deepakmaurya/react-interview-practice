import {BrowserRouter, Routes, Route, Outlet} from 'react-router-dom';
import Home from './pages/Home';
import Counter from './pages/Counter';
import UseMemo from './pages/UseMemo';
import UseCallback from './pages/UseCallback';
import Header from './layout/Header';

function HeaderLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route element={<HeaderLayout />}>
          <Route path="/counter" element={<Counter/>} />
          <Route path="/use-memo" element={<UseMemo/>} />
          <Route path="/use-callback" element={<UseCallback/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
