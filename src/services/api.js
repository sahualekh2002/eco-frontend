const API_URL = "http://`${process.env.NEXT_PUBLIC_API_URL}/api";


export async function adminLogin(data){

    const response = await fetch(
        `${API_URL}/admin/login`,
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(data)
        }
    );


    return await response.json();

}