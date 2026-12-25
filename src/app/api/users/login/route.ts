import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
connect();

export async function POST(request: NextRequest) {

    try {
        const reqBody = await request.json();
        const {email, password} = reqBody;
        console.log(reqBody);
        //check if user exists
        const user = await User.findOne({email});
        if (!user) {
            return NextResponse.json({
                message: "User does not exist",
                status: 404,
                success: false,
            });
        }
        //check if password is correct
        const isPasswordCorrect = await bcryptjs.compare(password, user.password);
        if (!isPasswordCorrect) {
            return NextResponse.json({
                message: "Invalid credentials",
                status: 401,
                success: false,
            });
        }

        // create a token data
        const tokenData = {
            id: user._id,
            email: user.email,
            username: user.username,
        };

        //create a token
        const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, {
            expiresIn: "1d",
        });
        const response = NextResponse.json({
            message: "Login successful",
            status: 200,
            success: true,
            
        });
        response.cookies.set("token", token, 
            {
            httpOnly: true});
        return response;
        
    }
    catch (error: any) {
        return NextResponse.json({
            message: error.message,
            status: 500,
            success: false,
        });
    }
}