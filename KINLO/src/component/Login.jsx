function Login() {
    return (

        <div className="bg-gray-700 flex items-center justify-center h-screen">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-80 text-center">
                <h2 className="text-red-500 font-bold mb-4">Login Here</h2>
                <h2 className="text-gray-500 mb-6">Sign In</h2>
                <input
                    type="email"
                    placeholder="UserId"
                    className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                    type="password"
                    placeholder="Enter Password"
                    className="w-full p-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                >
                    Sign In
                </button>

                <a
                    href="#"
                    className="text-sm text-blue-500 mt-4 block hover:underline"
                >
                    Forgot password?
                </a>
                <h1 className="text-sm mt-3 text-black">New User ? <a href="#" className="text-blue-600 block hover:underline">Sign Up</a></h1>
            </div>
        </div>
    )
}
export default Login;