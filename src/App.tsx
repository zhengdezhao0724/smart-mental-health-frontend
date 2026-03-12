import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import SuperdesignInventory from './pages/InventoryList/SuperdesignInventory';
import TaskManagement from './pages/TaskManagement/TaskManagement';
import Layout from './components/layout/Layout';
import { useUserStore } from './store/userStore';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = useUserStore((state) => state.token);
  return token ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/home" />} />
          <Route path="home" element={<Home />} />
          <Route path="inventory" element={<SuperdesignInventory />} />
          <Route path="tasks" element={<TaskManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
