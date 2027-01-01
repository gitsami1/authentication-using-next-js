import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
//import { sendEmail } from "@/helper/mailer";
import { sendMailNew } from "@/helper/sendNewMail";
export async function POST(request: NextRequest) {
  try {
    console.log("FORGOT PASSWORD API HIT");

    await connect();

    const reqBody = await request.json();
    const { email, emailType } = reqBody;
    console.log(reqBody);

    //check if user does not exist already exists
    const userExists = await User.findOne({ email });
    if (!userExists) {
        console.log("User does not exist");
      return NextResponse.json(
        { message: "invalid email" },
        { status: 400 },
      );
    }

    //send email verification
    await sendMailNew({ email, emailType, userId: userExists._id });
    return NextResponse.json({
      message: "reset email sent successfully",

      status: 201,
      success: true,
    });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
