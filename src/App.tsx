import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MoneyManagerProvider } from './context/MoneyManagerContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { DashboardPage, StocksPage, MutualFundsPage, FixedIncomePage, CashPage, SettingsPage, LoginPage, RegisterPage } from './pages';
import { PrivateRoute } from './components/layout/PrivateRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <MoneyManagerProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/" element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }>
              <Route index element={<DashboardPage />} />
              <Route path="stocks" element={<StocksPage />} />
              <Route path="mutual-funds" element={<MutualFundsPage />} />
              <Route path="fixed-income" element={<FixedIncomePage />} />
              <Route path="cash" element={<CashPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MoneyManagerProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
