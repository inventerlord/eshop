import User from "@/models/User";
import ApiError, { StatusCodes } from "@/modules/apiError.module";
import { Role } from "@/types/model.types";
import { NextFunction, Request, Response } from "express";
import validator from "validator"


export const register = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    try {
        const errors: {
            username?: string
            email?: string
            password?: string
        } = {}

        const { username, email, password, password_confirmation } = req.body

        !username
            ? errors.username = "Username Is Required"
            : !validator.isLength(username, { min: 3, max: 10 })
                ? errors.username = "username length must be between 3 to 10"
                : null

        !email
            ? errors.email = "Email Is Required"
            : !validator.isEmail(email)
                ? errors.email = "Please Enter a Valid Email"
                : null

        !password
            ? errors.password = "Password Is Required"
            : !validator.isLength(password, { min: 6, max: 100 })
                ? errors.password = "password length must be between 6 to 100 character"
                : !validator.equals(password, password_confirmation)
                    ? errors.password = "password and confirm password mis-match"
                    : null

        if (Object.keys(errors).length > 0) {
            throw new ApiError(errors, StatusCodes.BAD_REQUEST)
        }


        const dbUser = await User.findOne({
            $or: [{ email: email }, { username: username }]
        })


        if (dbUser) {
            dbUser!.username === username
                ? errors.username = "Username Already Exists"
                : null
            dbUser!.email === email
                ? errors.email = 'Email Already Exists'
                : null
            if (Object.keys(errors).length > 0) {
                throw new ApiError(errors, StatusCodes.CONFLICT);
            }
        }

        const newUser = await new User({
            username: username,
            email: email,
            password: password,
            role: Role.user,
        }).save();


        const token = await newUser.createAccessToken();

        return res.status(StatusCodes.CREATED).json({ access_token: token, user: newUser.newUserResponse() })

    } catch (error) {
        next(error)
    }
}

export const login = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    try {
        const errors: {
            username?: string
            email?: string
            password?: string
        } = {}
    } catch (error) {

    }
}