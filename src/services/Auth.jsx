import { Client, Account, ID } from "appwrite";
import config from "../config/config";
class AuthService{
     client = new Client();
     account;
     constructor(){
          this.client
               .setProject(config.appwrite_prject_id)// Your project ID
               .setEndpoint(config.appwrite_url);
          account = new Account(client);
     }
          async createAccount({email,password,name}){
               try {
                    const user = await account.create({
                    userId: ID.unique(),
                    email: email,
                    password: password,
                    name:name
                    });
                    if(user){
                         //call another method
                         return login({email,password});
                    }

               } catch (e){
                    console.error(e)
           }
           
          }
     async login({email,password}){
          try{
               
               const result = await account.createEmailPasswordSession({
                    email: email,
                    password: password
               });
               return result;
          }catch(error){
               throw error;
          }
     }
     async addVerification(){
        try{
          return await  account.createVerification({
               url: 'https://example.com/verify'//apps url where you want the user to redirect......when the app is loading it calls updateVerification fn....which verifie userId,secret key then sends successful or failure msg
           });
         
        }catch(error){
          throw error
        }
     }
      
     async updateVerification(){
         try{
          return await account.updateVerification({
               userId,
               secret
           });
         }catch(e){
          throw e;
         }  
     }
     
     async passwordReset(){
        try{
          return await account.createRecovery({
               email: 'email@example.com',
               url: 'https://example.com/recovery'//it is url to which the user redirected when clicking on the link sent to email of a user..........the url here is the app which displays reset password 
           });
           
        }catch(e){
          throw e;
        }
     }
     
     //update recovery on clicking on url sent to user in mail is redirected to pasword set page whioch 
     async updatePassword(){
          try{
               return await account.updateRecovery({
                    userId: '<USER_ID>',
                    secret: '<SECRET>',
                    password: 'password'
                });
                
          }catch(e){
               throw e;
          }
     }
     //logout
     async logOut(){
          try{
               return await account.deleteSessions();
          }catch(e){
               throw e;
          }
     }
}
const authService  = new AuthService();
export default authService;