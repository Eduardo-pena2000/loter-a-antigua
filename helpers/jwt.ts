
const jwt = require('jsonwebtoken'); 
export const validarJWTAdmin = (tokena: string) =>{
    
        return new Promise ( ( resolve, reject ) => {
            try{ 
                jwt.verify( tokena, process.env.JWT_SECRET ); 
                resolve( tokena ); 
            } catch (error) { 
                reject(false); 
            }
        });  
}
export const generarTokenUsuario = ( usuario: any ) => {
    return new Promise ( ( resolve, reject ) => {

        const payload = {
            uid: usuario._id,
            eid: usuario.tipo,
            email: usuario.email,
            nombre: usuario.nombre,
            monedas: usuario.monedas,
        };
    
        jwt.sign( payload, process.env.JWT_SECRET, {
            expiresIn: '12h'
        }, ( err:any, token:any ) => {
    
            if ( err ) {
                console.log(err);
                reject('No se pudo generar el JWT');
            } else {
                resolve( token );
            }
        });
    });
}
export const generarJWT = ( uid: string, eid: string, email: string, nombre: string, monedas: number ) => {

    return new Promise ( ( resolve, reject ) => {

        const payload = {
            uid,
            eid,
            email,
            nombre,
            monedas,
        };
    
        jwt.sign( payload, process.env.JWT_SECRET, {
            expiresIn: '12h'
        }, ( err:any, token:any ) => {
    
            if ( err ) {
                console.log(err);
                reject('No se pudo generar el JWT');
            } else {
                resolve( token );
            }
        });
    });
}
export const generarJWTAdmin = ( uid: string) => {

    return new Promise ( ( resolve, reject ) => {

        const payload = {
            uid, 
        };
    
        jwt.sign( payload, process.env.JWT_SECRET, {
            expiresIn: '12h'
        }, ( err:any, token:any ) => {
    
            if ( err ) {
                console.log(err);
                reject('No se pudo generar el JWT');
            } else {
                resolve( token );
            }
        });
    });
}

module.exports = {
    generarJWT,
    generarJWTAdmin,
    validarJWTAdmin,
}