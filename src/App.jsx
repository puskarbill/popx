import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';

const App = () => (
  // UserProvider wraps everything so name/email is accessible on all pages
  <UserProvider>
    <div className="frame">
      <BrowserRouter>
        <Routes>
          <Route path="/"         element={<Landing />}  />
          <Route path="/login"    element={<Login />}    />
          <Route path="/register" element={<Register />} />
          <Route path="/account"  element={<Account />}  />
        </Routes>
      </BrowserRouter>
    </div>
  </UserProvider>
);

export default App;
