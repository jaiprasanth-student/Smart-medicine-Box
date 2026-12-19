import jwt from 'jsonwebtoken';
const secret = () => process.env.JWT_SECRET || 'development-only-secret-change-before-deployment-123456';
export function createToken(user){return jwt.sign({sub:String(user.id),email:user.email},secret(),{expiresIn:'7d'});}
export function requireAuth(req,res,next){const h=req.headers.authorization||'';const token=h.startsWith('Bearer ')?h.slice(7):null;if(!token)return res.status(401).json({error:'Please sign in.'});try{req.userId=Number(jwt.verify(token,secret()).sub);next();}catch{return res.status(401).json({error:'Session expired. Please sign in again.'});}}
