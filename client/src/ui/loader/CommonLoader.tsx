import React from "react";

interface CommonLoaderProps {
    size?: number;
    color?: string;
}

const CommonLoader: React.FC<CommonLoaderProps> = ({ size  = 10 }) => {
    return (
        <div className="flex items-center justify-center">
            <div
                style={{ width: `${size * 4}px`, height: `${size * 4}px` }}
                className="animate-spin rounded-full border-4 border-slate-300 border-t-violet-600 dark:border-slate-700 dark:border-t-violet-300"
            />
        </div>
    );
};

export default CommonLoader;
