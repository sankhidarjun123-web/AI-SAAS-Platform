import { LogIn } from "lucide-react";

const LoginBtn = () => {
    return (
        <button
            className="
                flex
                gap-2
                items-center
                h-10
                px-4
                cursor-pointer
                rounded-xl
                text-sm
                font-medium

                common-btn
            "
        >
            <LogIn />
            <span>
                Login
            </span>
        </button>
    );
};

export default LoginBtn;
