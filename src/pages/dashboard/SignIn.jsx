import { useForm } from "react-hook-form"
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'
import { useState } from "react"

const SignIn =() =>{
  
    const {
           register,
           handleSubmit,
           formState:{errors},
           reset,
           watch,
           clearErrors,
           //setValue,
     }=useForm()

     const [phone, setphone] = useState()

    const onSubmit = (data) =>{
     console.log(data)
     reset()
     //setValue('email' , data.email)
    }

    const countryData =watch('country')

    return (
        <>
          <form onSubmit={handleSubmit(onSubmit)}>
               <div>
                    <label htmlFor="email">Email</label>
                    <input
                          {...register('email' ,{required :'Please enter your email'})}
                          type="email"
                          name="email" 
                          id ="email" 
                    />
                    {errors?.email && (
                         <small>{errors?.email?.message}</small>
                    )}
                    
               </div>

               <div>
                    <label htmlFor="password">Password</label>
                    <input 
                         {...register
                          (
                              'password' ,{required:'please enter password',
                              minLength:{
                                   value:8,
                                   message:'Password must be at least 8 char'
                              }
                              
                         })}
                          type="password"
                          name="password" 
                          id ="password" 
                    />
                    {errors?.password && (
                          <small>{errors?.password?.message}</small>
                    )}
               </div>
               
              {/*<div>
                  <label htmlFor="phone">Phone Number</label>
                     <PhoneInput
                     placeholder="Enter phone number"
                     value={phone}
                     onChange={setphone}/>
                </div>*/}

                <div>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                          {...register('phone' ,{
                              required :'Please enter your phone',
                              pattern:{
                                   value:/^[0-9]{10,15}$/,
                                   message:'please enter a valid phone number'
                              }
                         })}
                          type="number"
                          name="phone" 
                          id ="phone" 
                    />
                    {errors?.phone && (
                         <small>{errors?.phone?.message}</small>
                    )}
                    
               </div>

               <div>
                    <label htmlFor="country">Country</label>
                    <select 
                          {...register('country' ,{required :'Please select a country'})}
                          name="country" 
                          id ="country">  
                           <option value="">Select Country</option>
                             <option>Afghanistan</option>
                           <option>Iran</option>
                           <option>India</option>
                           <option>Pakistan</option>
                           <option>Germany</option>
                           <option>Canada</option>
                    </select>
                    {errors?.Country && (
                          <small>{errors?.Country?.message}</small>
                    )}
               </div>

               {countryData && (
                    
                    <div>
                    <label htmlFor="province">Province</label>
                    <select 
                          {...register('province' ,{required :'Please select a Province'})}
                          name="province" 
                          id ="province">  
                           <option value="">Select a province</option>
                         {countryData === 'Afghanistan' &&(
                              <>
                                    <option>Kabul</option>
                                    <option>Herat</option>
                                    <option>balkh</option>
                              </>
                         )}
                         {countryData === 'Iran' &&(
                              <>
                                    <option>Tehran</option>
                                     <option>Isfahan</option>
                              </>
                         )}
                         {countryData === 'India' &&(
                              <>
                                    <option>Delhi</option>
                                    <option>Hyderabad</option>
                              </>
                         )}
                         {countryData === 'Pakistan' &&(
                              <>
                                    <option>Islamabad</option>
                                    <option>Lahore</option>
                              </>
                         )}
                         {countryData === 'Germany' &&(
                              <>
                                    <option>Berlin</option>
                                    <option>Hamburg</option>
                              </>
                         )}
                         {countryData === 'Canada' &&(
                              <>
                                     <option>Toronto</option>
                                     <option>Ottawa</option>
                              </>
                         )}

                   </select>
                    {errors?.province && (
                          <small>{errors?.province?.message}</small>
                    )}
                   </div>
               )}

               <div>
                    <input 
                          type="submit"
                          value="SIGNIN"    
                    />
                    <input type="button" value="Clear" onClick={()=>clearErrors()} /> 
               </div>   
            </form>
       </>
    )
}
export default SignIn