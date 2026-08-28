import { useState } from "react";
import { useNavigate } from "react-router";
import { Eye, EyeOff, X, Check } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

export default function RegisterPage() {
    const [user, setUser] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmed, setConfirmed] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [errorState, setErrorState] = useState<string>("");
    const navigate = useNavigate();
    const validLength: boolean = password.length >= 8;
    const containsLower: boolean = /[a-z]/.test(password);
    const containsUpper: boolean = /[A-Z]/.test(password);
    const containsDigit: boolean = /[0-9]/.test(password);
    const containsSpecial: boolean = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const valid =
        validLength &&
        containsUpper &&
        containsLower &&
        containsDigit &&
        containsSpecial;

    async function handleRegistration(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!valid) {
            setErrorState("Invalid password.");
            return;
        } else if (!e.currentTarget.checkValidity()) {
            setErrorState("Invalid email.");
            return;
        } else if (password != confirmed) {
            setErrorState("Passwords do not match.");
            return;
        }

        const { error } = await supabase.auth.signUp({
            email: user,
            password: password,
            options: {
                emailRedirectTo: "/dashboard",
            },
        });

        if (error) {
            setErrorState(error.message);
            return;
        }
        navigate("/verify", { state: { email: user } });
    }

    return (
        <div className="page">
            <h1 className="text-5xl  pt-[100px] p-[15px]">Register</h1>
            <div className="bg-gray-200 mt-[50px] mx-auto w-[400px] h-auto border-gray-300 border-[2px] rounded-lg shadow p-[15px] flex flex-col">
                <form
                    method="post"
                    className="text-left flex flex-col text-lg"
                    onSubmit={(e) => handleRegistration(e)}
                    noValidate
                >
                    <label className="font-bold">Email</label>
                    <input
                        className="bg-white px-[10px] pt-[5px] pb-[3px] my-[5px] rounded-sm border-[1px] border-gray-300"
                        name="email"
                        required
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
                            required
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
                    <label className="font-bold">Confirm Password</label>
                    <input
                        className="bg-white px-[10px] pt-[5px] pb-[3px] my-[5px] rounded-sm border-[1px] border-gray-300"
                        name="confirm"
                        type={showPassword ? "text" : "password"}
                        autoCapitalize="off"
                        autoComplete="off"
                        spellCheck="false"
                        onChange={(e) => setConfirmed(e.target.value)}
                        required
                    ></input>
                    <p className="text-sm pt-[10px]">Password must contain:</p>
                    <ul className="pt-[5px] pb-[10px] text-sm">
                        <li
                            className={`flex relative text-md ${validLength ? "text-green-500" : "text-red-500"} `}
                        >
                            {validLength ? (
                                <Check size="20" className="pr-[5px]" />
                            ) : (
                                <X size="20" className="pr-[5px]" />
                            )}
                            Minimum of 8 characters
                        </li>
                        <li
                            className={`flex relative text-md ${containsLower ? "text-green-500" : "text-red-500"} `}
                        >
                            {containsLower ? (
                                <Check size="20" className="pr-[5px]" />
                            ) : (
                                <X size="20" className="pr-[5px]" />
                            )}
                            At least one lowercase letter (a-z)
                        </li>
                        <li
                            className={`flex relative text-md ${containsUpper ? "text-green-500" : "text-red-500"} `}
                        >
                            {containsUpper ? (
                                <Check size="20" className="pr-[5px]" />
                            ) : (
                                <X size="20" className="pr-[5px]" />
                            )}
                            At least one uppercase letter (A-Z)
                        </li>
                        <li
                            className={`flex relative text-md ${containsDigit ? "text-green-500" : "text-red-500"} `}
                        >
                            {containsDigit ? (
                                <Check size="20" className="pr-[5px]" />
                            ) : (
                                <X size="20" className="pr-[5px]" />
                            )}
                            At least one digit (0-9)
                        </li>
                        <li
                            className={`flex relative text-md ${containsSpecial ? "text-green-500" : "text-red-500"} `}
                        >
                            {containsSpecial ? (
                                <Check size="20" className="pr-[5px]" />
                            ) : (
                                <X size="20" className="pr-[5px]" />
                            )}
                            At least one special character
                        </li>
                    </ul>
                    {errorState.length > 0 ? (
                        <p className="text-red-500 text-sm text-center mb-2">
                            {errorState}
                        </p>
                    ) : (
                        <></>
                    )}
                    <button
                        type="submit"
                        className="mt-[5px] py-[7px] bg-blue-500 border-[1px] border-blue-300 text-white rounded-sm 
                        cursor-pointer hover:bg-white hover:text-blue-500 hover:border-gray-300 active:bg-blue-500 active:border-[1px] 
                        active:border-blue-300 active:text-white"
                    >
                        Register
                    </button>
                </form>
                <button
                    className="mt-[15px] py-[7px] bg-white rounded-sm border-[1px] border-gray-300 text-lg cursor-pointer"
                    onClick={() => navigate("/login")}
                >
                    Already have an account? Login
                </button>
            </div>
        </div>
    );
}
