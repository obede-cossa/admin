import { UserProps, useUserStore } from "@/store/zustand";
import axios from "@/lib/axios";

export default async function fetchUser() : Promise<void>{
    const { setState } = useUserStore;
    console.log("fetching user")
    try {

        const res = await axios.get('/api/user', {
          headers: {
            'Content-Type': 'application/json',
          }
        });

        console.log(res)
        const {user } : { user: UserProps } = res.data
        
        if (user.tipo === 'admin') {
          setState({user}); // Dados do usuário
          // console.log(user)
        }else{
          setState({user: null})
          throw new Error("Not Allowed")
        }
      } catch (error : any) {

        console.error('Error fetching user data:', error);
        
        setState({ user: null });
        
        throw new Error(error.message)
      }

}