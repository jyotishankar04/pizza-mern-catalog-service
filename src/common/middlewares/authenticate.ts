/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { expressjwt } from "express-jwt";
import { expressJwtSecret } from "jwks-rsa";
import { Request } from "express";
import config from "config";
import { AuthCookie } from "../../types";
export const authenticate = expressjwt({
    secret: expressJwtSecret({
        jwksUri: config.get("auth.jwksUri"),
        cache: true,
        rateLimit: true,
    }),
    algorithms: ["RS256"],
    getToken: (req: Request) => {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.split(" ")[1] !== "undefined") {
            const token = authHeader.split(" ")[1];
            if (token) {
                return token;
            }
            return undefined;
        }
        if (req.cookies.accessToken) {
            const { accessToken } = req.cookies as AuthCookie;
            return accessToken;
        }
        return undefined;
    },
});
