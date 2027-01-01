import {NextResponse} from "next/server";


export async function POST(request: Request) {

    try{
        const response = NextResponse.json({message: "Logout successful", success:true});
        response.cookies.set("token", "", {httpOnly: true, expires: new Date(0)});
        return response;
    }
    catch(error){
        console.error(error);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }

}