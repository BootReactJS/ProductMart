const jwt = require("jsonwebtoken");
const randomString = Math.random().toString(36).substring(2, 12);

function verifyToken(request, response, next){
    //console.log("verifyToken ", request.headers["authorization"])
   // response.send("verifyToken ", request.headers["Authorization"])
   let token
    if (!request.headers["authorization"]) {
        response.send({ ok: false, message: "Token is missing" });
     }else{
        token = request.headers["authorization"].slice(7)
      // console.log(token)
        jwt.verify(token, randomString, (error, data) =>{

            if(error){
                response.send({ ok: false, message: "invalid Token" });

            }else{
                next();
            }
        })

     }



}

module.exports = verifyToken;