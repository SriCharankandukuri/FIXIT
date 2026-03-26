import React from 'react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {
    const { setShowUserLogin, setUser, axios, navigate, setError } = useAppContext();
    const [state, setState] = React.useState("login");
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [isLoading, setIsLoading] = React.useState(false);

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        setIsLoading(true);
        setError(null);
        
        try {
            const { data } = await axios.post(
                `/api/user/${state}`,
                { name, email, password },
                {
                    withCredentials: true,
                    headers: { 'Content-Type': 'application/json' }
                }
            );

            if (data.success) {
                setUser(data.user);
                setShowUserLogin(false);
                navigate('/');
                toast.success(
                    state === "login" 
                        ? "Login successful!" 
                        : "Account created successfully!"
                );
            } else {
                throw new Error(data.message || "Authentication failed");
            }
        } catch (error) {
            console.error("Auth error:", error);
            const errorMsg = error.response?.data?.message || 
                           error.message || 
                           "Authentication failed";
            
            setError(errorMsg);
            toast.error(errorMsg);
            
            if (error.response?.status === 401) {
                setPassword('');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-30 flex items-center bg-black/50">
            <form
                onSubmit={onSubmitHandler}
                onClick={(e) => e.stopPropagation()}
                className="m-auto bg-white p-8 rounded-lg shadow-xl w-full max-w-md"
            >
                <h2 className="text-2xl font-medium text-center mb-6">
                    <span className="text-primary">User</span> {state === "login" ? "Login" : "Sign Up"}
                </h2>

                {state === "register" && (
                    <div className="mb-4">
                        <label className="block mb-1">Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                )}

                <div className="mb-4">
                    <label className="block mb-1">Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                </div>

                <div className="mb-6">
                    <label className="block mb-1">Password</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2 border rounded"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-2 rounded-md text-white ${
                        isLoading ? 'bg-gray-400' : 'bg-primary hover:bg-primary-dull'
                    }`}
                >
                    {isLoading ? 'Processing...' : state === "register" ? "Create Account" : "Login"}
                </button>

                <p className="mt-4 text-center">
                    {state === "register" ? (
                        <>Already have an account?{' '}
                        <button 
                            type="button"
                            onClick={() => setState("login")}
                            className="text-primary"
                        >
                            Login here
                        </button></>
                    ) : (
                        <>Don't have an account?{' '}
                        <button 
                            type="button"
                            onClick={() => setState("register")}
                            className="text-primary"
                        >
                            Register here
                        </button></>
                    )}
                </p>
            </form>
        </div>
    );
};

export default Login;