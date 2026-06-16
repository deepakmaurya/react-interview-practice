import {BrowserRouter, Routes, Route, Outlet} from 'react-router-dom';
import Home from './pages/Home';
import Counter from './pages/Counter';
import UseMemo from './pages/UseMemo';
import UseCallback from './pages/UseCallback';
import UseContext from './pages/UseContext';
import UseRef from './pages/UseRef';
import InfiniteScroll from './pages/InfiniteScroll';
import DebounceSearch from './pages/DebounceSearch';
import MultiStepForm from './pages/MultiStepForm';
import Header from './layout/Header';
import { ThemeProvider } from './context/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';

function AppLayout() {
  return (
    <>
      <ThemeToggle />
      <Header />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home/>} />
            <Route path="/counter" element={<Counter/>} />
            <Route path="/use-memo" element={<UseMemo/>} />
            <Route path="/use-callback" element={<UseCallback/>} />
            <Route path="/use-context" element={<UseContext/>} />
            <Route path="/use-ref" element={<UseRef/>} />
            <Route path="/infinite-scroll" element={<InfiniteScroll/>} />
            <Route path="/debounce-search" element={<DebounceSearch/>} />
            <Route path="/multi-step-form" element={<MultiStepForm/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
