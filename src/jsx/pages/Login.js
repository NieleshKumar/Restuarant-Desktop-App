import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { loadingToggleAction,loginAction,
} from '../../store/actions/AuthActions';

//
import secureLocalStorage from "react-secure-storage"
import logo from '../../images/logo-full.png'
import bgimage from '../../images/login-img/pic-5.jpg';
import useLogin from '../../api/useLogin';
import swal from 'sweetalert';
import { requestPermission } from '../../firebase';

function Login (props) {
	const navigate = useNavigate();
	const {
		onLogin,
		isValid,
		loading,
		errors,
		setPassword,
		setUserName,
		username,
		password,
		setErrors
	  } = useLogin()
    const  [errorsObj, setErrorsObj] = useState ({ username: '', password: '' })
    const dispatch = useDispatch();


	function loginFailed () {
		swal("Login failed", Notification.permission === 'granted' ? "" :`
		Notification permission not granted\n 
		1. Open your browser settings.\n
		2. Navigate to Privacy and Security settings.\n
		3. Find the Notifications section.\n
		4. Allow notifications for this site.\n`, "info")
	}

	function loginUser(e) {
		if(loading){
			return
		
		}
		e.preventDefault();
		if(Notification.permission === 'granted'){
			handleLogin(e)
			return
		}
		swal({
			title: "Notifications need to be allowed to Login",
			text:
				`Please allow notifications to continue`,
			icon: "warning",
			buttons: true,
			dangerMode: true,
		}).then((res) => {
			if (res) {
				requestPermission().then(res => {
					if(res && Notification.permission === 'granted'){
						handleLogin(e)
					}
					else{
						loginFailed()
					}
				})
			} else {
			}
		})
	}

    function handleLogin(e) {

		
        e.preventDefault();
        let error = false;
        const errorObj = { ...errorsObj };
        if (username === '') {
            errorObj.username = 'UserName is Required';
            error = true;
        }
        if (password === '') {
            errorObj.password = 'Password is Required';
            error = true;
        }
        setErrorsObj(errorObj);
		setErrors(errorObj)
        if (error) {
			return ;
		}
		onLogin()
		// dispatch(loadingToggleAction(true));

		// dispatch(loginAction(username, password, navigate));
		
		/* dispatch(loginAction(username, password, props.history)).then((result) => {
			if(typeof(result) != 'undefined' && result != null && result.registered == true){
				navigate('/dashboard');
			}
		}); */
		
		//navigate('/dashboard');
    }


	const checkLocalCreds = async () => {
		let storedCreds = await secureLocalStorage.getItem('creds')
		// console.log('storedCreds',storedCreds)
		if(storedCreds){
		  storedCreds = JSON.parse(storedCreds)
		  let storedUserName = storedCreds?.username
		  let storedPassword = storedCreds?.password
		  setUserName(storedUserName)
		  setPassword(storedPassword)
		}
	  }
	  useEffect(() => {
		checkLocalCreds()
	  },[])

  return (
        
        
                
		<div className="container mt-0">
			<div className="row  align-items-center justify-contain-center bg-login">
				<div className="col-xl-12 mt-5">
					<div className="card border-0">
						<div className="card-body login-bx">
							<div className="row mt-5">
								<div className="col-xl-8 col-md-6  text-center">
									<img src={bgimage} className="food-img" alt="" />
								</div>
								<div className="col-xl-4 col-md-6 pe-0">
									<div className="sign-in-your">
										<div className="text-center mb-3">
											<img src={logo} className="mb-3" alt="" />
											<h4 className="fs-20 font-w800 text-black">Create an Account</h4>
											<span className="dlab-sign-up">Sign Up</span>
										</div>
										{props.errorMessage && (
											<div className='bg-red-300 text-red-900 border border-red-900 p-1 my-2'>
												{props.errorMessage}
											</div>
										)}
										{props.successMessage && (
											<div className='bg-green-300 text-green-900 border border-green-900 p-1 my-2'>
												{props.successMessage}
											</div>
										)}
										<form onSubmit={loginUser}>
											<div className="mb-3">
												<label className="mb-1"><strong>UserName</strong></label>
												<input type="username" className="form-control" value={username} onChange={(e) => setUserName(e.target.value)} />
												{errors?.username && <div className="text-danger fs-12">{errors?.username}</div>}
											</div>
											<div className="mb-3">
												<label className="mb-1"><strong>Password</strong></label>
												<input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
													{errors?.password && <div className="text-danger fs-12">{errors?.password}</div>}
											</div>
											<div className="row d-flex justify-content-between mt-4 mb-2">
												<div className="mb-3">
													<div className="form-check custom-checkbox ms-1">
														<input type="checkbox" className="form-check-input" id="basic_checkbox_1" />
														<label className="form-check-label" htmlFor="basic_checkbox_1">Remember my preference</label>
													</div>
												</div>
												{/* <div className="mb-3">
													<Link to="/page-register">Sign up</Link>
												</div> */}
											</div>
											<div className="text-center">
												<button type="submit" className="btn btn-primary btn-block" disabled={loading}>
													{
														loading ?
														<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> :
														"Sign Me In"
													}
													</button>
											</div>
										</form>
										{/* <div className="text-center my-3">
											<span className="dlab-sign-up style-1">Continue With</span>
										</div>
										<div className="mb-3 dlab-signup-icon">
											<button className="btn btn-outline-light me-1"><i className="fa-brands fa-facebook me-2 facebook"></i>Facebook</button>
											<button className="btn btn-outline-light me-1"><i className="fa-brands fa-google me-2 google"></i>Google</button>
											<button className="btn btn-outline-light mt-lg-0 mt-md-1 mt-sm-0 mt-1 linked-btn"><i className="fa-brands fa-linkedin me-2 likedin"></i>linkedin</button>
										</div>
										<div className="text-center">
											<span>Don't have an account <NavLink to="/page-register" className="text-primary"> Sign up</NavLink></span>
										</div> */}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
            
    )
}

const mapStateToProps = (state) => {
    return {
        errorMessage: state.auth.errorMessage,
        successMessage: state.auth.successMessage,
        showLoading: state.auth.showLoading,
    };
};
export default connect(mapStateToProps)(Login);