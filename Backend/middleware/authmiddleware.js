import jwt from "jsonwebtoken";
const authMiddleware = (req, res, next) => {
    try{
    const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({error: "Access denied. No token provided."});
    }
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
} catch(err) {
    return res.status(401).json({error: "Invalid token"});
}
};
export default authMiddleware;
