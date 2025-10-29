import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';

// Layout
import { Layout } from './components/expense/Layout';

// Pages
import { RequestList } from './pages/RequestList';
import { RequestDetail } from './pages/RequestDetail';
import { ContractRequest } from './pages/ContractRequest';
import { PurchaseRequest } from './pages/PurchaseRequest';
import { PurchaseRequestDetail } from './pages/PurchaseRequestDetail';
import { BudgetRequest } from './pages/BudgetRequest';
import { BudgetAdjustment } from './pages/BudgetAdjustment';
import { ExpenseRequest } from './pages/ExpenseRequest';
import { ApprovalLineCustom } from './components/ApprovalLineCustom';
import { ApprovalLineList } from './pages/ApprovalLineList';

function App() {
  try {
    return (
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<RequestList />} />
              <Route path="requests" element={<RequestList />} />
              <Route path="requests/:id" element={<RequestDetail />} />
              <Route path="new/pre/contract" element={<ContractRequest />} />
              <Route path="new/pre/purchase" element={<PurchaseRequest />} />
              <Route path="purchase/:id" element={<PurchaseRequestDetail />} />
              <Route path="new/pre/budget" element={<BudgetAdjustment />} />
              <Route path="new/post/expense" element={<ExpenseRequest />} />
              <Route path="approval-settings" element={<ApprovalLineCustom />} />
              <Route path="approval-lines" element={<ApprovalLineList />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    );
  } catch (error) {
    console.error('App Error:', error);
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-red-900 mb-4">오류 발생</h1>
          <pre className="text-left text-red-700 bg-red-100 p-4 rounded overflow-auto max-w-2xl">
            {error instanceof Error ? error.stack : String(error)}
          </pre>
        </div>
      </div>
    );
  }
}

export default App;


