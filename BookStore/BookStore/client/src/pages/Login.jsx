import { useContext } from "react";
import { GlobalState } from "../context/GlobalCOntext";

function Login() {


    const { loginFormData, setLoginFormData, loginUser } = useContext(GlobalState);

    const handleOnSubmit = (e) => {
        e.preventDefault();
        loginUser();

    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">Login</h2>
                <form onSubmit={handleOnSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600" htmlFor="email">
                            Email
                        </label>
                        <input
                            value={loginFormData.userEmail}
                            onChange={(e) => setLoginFormData({ ...loginFormData, userEmail: e.target.value })}
                            type="email"
                            id="email"
                            name="userEmail"
                            className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600" htmlFor="password">
                            Password
                        </label>
                        <input
                            value={loginFormData.userPassword}
                            onChange={(e) => setLoginFormData({ ...loginFormData, userPassword: e.target.value })}
                            type="password"
                            id="password"
                            name="userPassword"
                            className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-xl font-semibold transition duration-200"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}


export default Login