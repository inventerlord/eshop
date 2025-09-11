import dotenv from "dotenv"

dotenv.config();

interface Config {
    port: number;
    nodeEnv: string;
    mongo_uri: string;
    frontend_uri: string;
    tokens: {
        jwt_secret: string,
        jwt_refresh_secret: string,
        admin_jwt_secret: string,
    }

}
const config: Config = {
    port: Number(process.env.PORT) || 3000,
    nodeEnv: process.env.NODE_ENV || "development",
    mongo_uri: process.env.MONGO_URI!,
    frontend_uri: process.env.FRONTEND_URI || 'http://localhost',
    tokens: {
        jwt_secret: process.env.JWT_SECRET || "",
        jwt_refresh_secret: process.env.ADMIN_JWT_SECRET || "",
        admin_jwt_secret: process.env.JWT_REFRESH_SECRET || "",
    }

}


export default config