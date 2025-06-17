export default async function setCsrfToken(){
    try {
        const response = await fetch(`${import.meta.env.VITE_BACKEND_PATH}/sanctum/csrf-cookie`, {
            method: "GET",
            credentials: 'include',
            headers: {
                'Accept': 'application/json'
            }
        });
        const status = response.status;
        console.log(response)

        if(status !== 204){
            // const json = await response.json()
            await response.json()
            // console.log(json)
        }
        
    } catch (error : any) {
        console.log(error)
        throw new Error(error.message)
    }

}