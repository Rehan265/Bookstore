import { useContext, useState } from "react";
import { GlobalState } from "../context/GlobalCOntext";

function Register() {

    const { registerFormData, setRegisterFormData, registerUser } = useContext(GlobalState);

    const handleOnSubmit = (e) => {
        e.preventDefault();
        registerUser();

    }
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">Register</h2>
                <form onSubmit={handleOnSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600" htmlFor="name">
                            Username
                        </label>
                        <input
                            value={registerFormData.userName}
                            onChange={(e) => setRegisterFormData({ ...registerFormData, userName: e.target.value })}
                            type="text"
                            id="name"
                            name="userName"
                            className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600" htmlFor="email">
                            Email
                        </label>
                        <input
                            value={registerFormData.userEmail}
                            onChange={(e) => setRegisterFormData({ ...registerFormData, userEmail: e.target.value })}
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
                            value={registerFormData.userPassword}
                            onChange={(e) => setRegisterFormData({ ...registerFormData, userPassword: e.target.value })}
                            type="password"
                            id="password"
                            name="userPassword"
                            className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-xl font-semibold transition duration-200"
                    >
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register