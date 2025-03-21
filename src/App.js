import { lazy, Suspense, useEffect } from 'react';

/// Components
import Index from "./jsx";
import { connect, useDispatch } from 'react-redux';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
// action
import { checkAutoLogin } from './services/AuthService';
import { isAuthenticated } from './store/selectors/AuthSelectors';
/// Style
import "./vendor/bootstrap-select/dist/css/bootstrap-select.min.css";
import "./css/style.css";
import { AuthContext, MenuContext } from './context';
import Restaurant from './context/restaurant';
import Business from './context/business';
import Offer from './context/offer';
import SimpleCont from './context/simpleCont';
import { useAuthContext } from './context/auth';
import { generateToken, reequestToken } from './firebase';
import OrderModals from './jsx/components/Dashboard/Restaurant/OrderModals';
import secureLocalStorage from 'react-secure-storage';


const SignUp = lazy(() => import('./jsx/pages/Registration'));
const ForgotPassword = lazy(() => import('./jsx/pages/ForgotPassword'));
const Login = lazy(() => {
  return new Promise(resolve => {
    setTimeout(() => resolve(import('./jsx/pages/Login')), 500);
  });
});

function withRouter(Component) {
  function ComponentWithRouterProp(props) {
    let location = useLocation();
    let navigate = useNavigate();
    let params = useParams();

    return (
      <Component
        {...props}
        router={{ location, navigate, params }}
      />
    );
  }

  return ComponentWithRouterProp;
}



function App(props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {userData} = useAuthContext()
  
  // useEffect(() => {
  //   checkAutoLogin(dispatch, navigate);
  // }, []);

    
  
  useEffect(() => {
    // reequestToken()
    // generateToken()
    if(userData){

      navigate(secureLocalStorage.getItem('prevRoute') ?? '/orders');
    }
  },[userData])
  
  let routeblog = (
   
    <Routes>
       <Route exact path="/"  element={ <Navigate to="/login" replace />}/>
          
      <Route path='/login' element={<Login />} />
      <Route path='/page-register' element={<SignUp />} />
      <Route path='/page-forgot-password' element={<ForgotPassword />} />
      <Route exact path="*"  element={ <Navigate to="/login" replace />}/>
    </Routes>
    
  );
  if (userData) {
    return (
      <>
        <Suspense fallback={
          <div id="preloader">
            <div className="sk-three-bounce">
              <div className="sk-child sk-bounce1"></div>
              <div className="sk-child sk-bounce2"></div>
              <div className="sk-child sk-bounce3"></div>
            </div>
          </div>
        }
        >
          <Index />
          <OrderModals />
        </Suspense>
      </>
    );

  } else {
    return (
      <div className="vh-100">
        <Suspense fallback={
          <div id="preloader">
            <div className="sk-three-bounce">
              <div className="sk-child sk-bounce1"></div>
              <div className="sk-child sk-bounce2"></div>
              <div className="sk-child sk-bounce3"></div>
            </div>
          </div>
        }
        >
          {routeblog}
        </Suspense>
      </div>
    );
  }
};


const mapStateToProps = (state) => {
  return {
    isAuthenticated: isAuthenticated(state),
  };
};

const Providers = ({ children }) => {
  return (
    <AuthContext.Provider>
      <Restaurant.Provider>
        <Business.Provider>
          <MenuContext.Provider>
            <Offer.Provider>
              {children}
            </Offer.Provider>
          </MenuContext.Provider>
        </Business.Provider>
      </Restaurant.Provider>
    </AuthContext.Provider>

  )
}

const MainApp = () => {
  return(
  <Providers>
    <App/>
  </Providers>

  )
}

//export default connect((mapStateToProps)(App)); 
export default withRouter(connect(mapStateToProps)(MainApp));

