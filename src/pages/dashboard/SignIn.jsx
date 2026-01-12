import { useForm } from "react-hook-form"

const SignIn =() =>{
  
    const {register, handleSubmit, formState:{errors} }=useForm()

    const onSubmit = (data) =>{
     console.log(data)
    }

    return (
        <>
          <form onSubmit={handleSubmit(onSubmit)}>
               <div>
                    <label htmlFor="email">Email</label>
                    <input
                          {...register('email' ,{required :true})}
                          type="email"
                          name="email" 
                          id ="email" 
                    />
                    {errors?.email && (
                         <small>Pleae enter your email</small>
                    )}
                    
               </div>

               <div>
                    <label htmlFor="password">Password</label>
                    <input 
                          {...register('password' ,{required :true})}
                          type="password"
                          name="password" 
                          id ="password" 
                    />
                    {errors?.password && (
                          <small>Pleae enter your password</small>
                    )}
               </div>

               <div>
                    <input 
                          type="submit"
                          value="SIGNIN"    
                    /> 
               </div>   
            </form>
       </>
    )
}
export default SignIn