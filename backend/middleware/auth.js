import jwt from "jsonwebtoken";

export default function(req,res,next){

    const token=req.headers.authorization;

    if(!token){

        return res.status(401).json({

            success:false,

            message:"Unauthorized"

        });

    }

    try{

        const decoded=jwt.verify(

            token.replace("Bearer ",""),

            process.env.JWT_SECRET

        );

        req.user=decoded;

        next();

    }

    catch{

        res.status(401).json({

            success:false

        });

    }

}