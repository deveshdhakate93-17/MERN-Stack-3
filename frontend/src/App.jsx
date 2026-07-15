import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BackgroundCanvas from './components/BackgroundCanvas';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import ProductDetails from './pages/ProductDetails';
import PersonsList from './pages/PersonsList';
import PersonProfile from './pages/PersonProfile';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <>
      <BackgroundCanvas />
      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected routes — require valid JWT session */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/edit/:id" element={<EditProduct />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/persons" element={<PersonsList />} />
            <Route path="/person/:id" element={<PersonProfile />} />
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
