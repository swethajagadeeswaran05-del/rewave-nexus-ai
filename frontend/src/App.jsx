import './App.css'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CartProvider } from './state/CartProvider.jsx'

const AppShell = lazy(() => import('./layouts/AppShell.jsx'))
const AuthPage = lazy(() => import('./pages/AuthPage.jsx'))
const LandingPage = lazy(() => import('./pages/LandingPage.jsx'))
const page = (name) => lazy(() => import('./pages/WorkspacePages.jsx').then((module) => ({ default: module[name] })))
const AdminPage = page('AdminPage')
const ArtisanPage = page('ArtisanPage')
const AssistantPage = page('AssistantPage')
const CartPage = page('CartPage')
const FabricAnalysisPage = page('FabricAnalysisPage')
const FabricVerificationPage = page('FabricVerificationPage')
const LabelOcrPage = page('LabelOcrPage')
const MarketplacePage = page('MarketplacePage')
const NotFoundPage = page('NotFoundPage')
const OrdersPage = page('OrdersPage')
const ProductDetailPage = page('ProductDetailPage')
const RecommendationsPage = page('RecommendationsPage')
const SustainabilityPage = page('SustainabilityPage')
const TraceabilityPage = page('TraceabilityPage')
const WorkspaceDashboard = page('WorkspaceDashboard')

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Suspense fallback={<div className="app-loading" role="status">Opening your ReWave workspace…</div>}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/register" element={<AuthPage mode="register" />} />
            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<WorkspaceDashboard />} />
              <Route path="/fabric-analysis" element={<FabricAnalysisPage />} />
              <Route path="/fabric-verification" element={<FabricVerificationPage />} />
              <Route path="/label-ocr" element={<LabelOcrPage />} />
              <Route path="/recommendations" element={<RecommendationsPage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/products/:productId" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/artisan" element={<ArtisanPage />} />
              <Route path="/traceability" element={<TraceabilityPage />} />
              <Route path="/sustainability" element={<SustainabilityPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Route>
            <Route path="/app" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
