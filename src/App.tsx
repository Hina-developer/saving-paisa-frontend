import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Deposit from './pages/Deposit';
import WatchAds from './pages/WatchAds';
// import Withdraw from './pages/Withdraw';
import Admin from './pages/Admin';
import Approve from './pages/Approve';
import Reject from './pages/Reject';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/deposit"
            element={
              <ProtectedRoute>
                <Deposit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/watch-ads"
            element={
              <ProtectedRoute>
                <WatchAds />
              </ProtectedRoute>
            }
          />
          <Route
            // path="/withdraw"
            // element={
            //   <ProtectedRoute>
            //     {/* <Withdraw /> */}
            //   </ProtectedRoute>
            // }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly={true}>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/approve"
            element={
              <ProtectedRoute adminOnly={true}>
                <Approve />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reject"
            element={
              <ProtectedRoute adminOnly={true}>
                <Reject />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;