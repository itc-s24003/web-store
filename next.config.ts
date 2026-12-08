import type { NextConfig } from "next";
import { networkInterfaces } from "os";


const ips = Object.values(networkInterfaces()).filter(netIs => netIs !== undefined).map(net => net.filter(netI => !netI.internal).map(n => n.address)).flat()

const isDev = process.env.NODE_ENV === "development";



const nextConfig: NextConfig = {
    /* config options here */
    experimental: {
        agentFeedback: true,
        authInterrupts: true
    },

    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**.public.blob.vercel-storage.com"
            }
        ]
    },

    allowedDevOrigins: isDev ? ips : [],
    
    
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
    reactStrictMode: false,
    
    
    headers() {
        return [
            {
                source: "/",
                headers: [
                    {
                        key: "Access-Control-Allow-Origin",
                        value: "https://localhost:5000/",
                    },
                    {
                        key: "Access-Control-Allow-Methods",
                        value: "GET,POST"
                    },
                    {
                        key: "Access-Control-Allow-Headers",
                        value: "Content-Type"
                    }
                ]
            },
        ]
    }
};

export default nextConfig;
