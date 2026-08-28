import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
    const [user, setUser] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const navigate = useNavigate();

    return (
        <div className="page">
            <h1 className="text-5xl  pt-[100px] p-[15px]">Login</h1>
            <div
                className="bg-gray-200 mt-[50px] mx-auto w-[400px] h-auto border-gray-300 border-[2px] 
            rounded-lg shadow p-[15px] flex flex-col"
            >
                <form method="post" className="text-left flex flex-col text-lg">
                    <label className="font-bold">Email</label>
                    <input
                        className="bg-white px-[10px] pt-[5px] pb-[3px] my-[5px] rounded-sm border-[1px] border-gray-300"
                        name="email"
                        onChange={(e) => setUser(e.target.value)}
                        autoCapitalize="off"
                        autoComplete="off"
                        spellCheck="false"
                        type="email"
                    ></input>
                    <label className="font-bold">Password</label>
                    <div className="relative">
                        <input
                            className="bg-white px-[10px] pt-[5px] pb-[3px] my-[5px] rounded-sm border-[1px] border-gray-300 w-full pr-[40px]"
                            name="password"
                            onChange={(e) => setPassword(e.target.value)}
                            type={showPassword ? "text" : "password"}
                            autoCapitalize="off"
                            autoComplete="off"
                            spellCheck="false"
                        ></input>
                        <button
                            className="show-password absolute -translate-x-8 translate-y-3.25 cursor-pointer"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={
                                showPassword ? "Hide password" : "Show password"
                            }
                        >
                            {showPassword ? (
                                <EyeOff size={22} />
                            ) : (
                                <Eye size={22} />
                            )}
                        </button>
                    </div>
                    <Link to="/" className="underline text-sm w-[32%]">
                        Forgot Password?
                    </Link>
                    <button
                        type="submit"
                        className="mt-[20px] py-[7px] bg-blue-500 border-[1px] border-blue-300 text-white rounded-sm 
                        cursor-pointer hover:bg-white hover:text-blue-500 hover:border-gray-300 active:bg-blue-500 active:border-[1px] 
                        active:border-blue-300 active:text-white"
                    >
                        Sign in
                    </button>
                </form>
                <button
                    className="mt-[15px] py-[7px] bg-white rounded-sm border-[1px] border-gray-300 mb-[5px] text-lg cursor-pointer"
                    onClick={() => navigate("/register")}
                >
                    Don't have an account? Register
                </button>
            </div>
        </div>
    );
}
