import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import AdminContactRequestsPage from './pages/AdminContactRequestsPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminListingsPage from './pages/AdminListingsPage'
import AdminModerationPage from './pages/AdminModerationPage'
import AdminPhonesPage from './pages/AdminPhonesPage'
import AdminUsersPage from './pages/AdminUsersPage'
import BrowseListingsPage from './pages/BrowseListingsPage'
import CategoriesPage from './pages/CategoriesPage'
import ContactSellerPage from './pages/ContactSellerPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import PostItemPage from './pages/PostItemPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import SellerContactRequestsPage from './pages/SellerContactRequestsPage'
import SellerCreateListingPage from './pages/SellerCreateListingPage'
import SellerDashboardPage from './pages/SellerDashboardPage'
import SellerEditListingPage from './pages/SellerEditListingPage'
import SellerProfilePage from './pages/SellerProfilePage'
import SignupPage from './pages/SignupPage'

function App() {
  const location = useLocation()

  return (
    <Layout>
      <div key={location.pathname} className="animate-fadeUp">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowseListingsPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/contact/:id" element={<ContactSellerPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/seller/dashboard" element={<SellerDashboardPage />} />
          <Route path="/seller/post-item" element={<PostItemPage />} />
          <Route path="/seller/create-listing" element={<SellerCreateListingPage />} />
          <Route path="/seller/edit-listing/:id" element={<SellerEditListingPage />} />
          <Route path="/seller/requests" element={<SellerContactRequestsPage />} />
          <Route path="/seller/profile" element={<SellerProfilePage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/listings" element={<AdminListingsPage />} />
          <Route path="/admin/phones" element={<AdminPhonesPage />} />
          <Route path="/admin/requests" element={<AdminContactRequestsPage />} />
          <Route path="/admin/moderation" element={<AdminModerationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Layout>
  )
}

export default App
