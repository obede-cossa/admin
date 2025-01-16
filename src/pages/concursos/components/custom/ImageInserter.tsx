// import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
// import { Input } from '@/components/ui/input'
// import { FormDataConcurso } from '@/schemas/concursos-schema'
// import { useState } from 'react'
// import { UseFormReturn } from 'react-hook-form'

// function ImageInserter({form} : {form: UseFormReturn<FormDataConcurso>}) {
//     const [loading, setLoading] = useState(false)
//     const [imgSrc, setImgSrc] = useState<string | null >(null)


//     function parseImage(file : Blob){

//         try {
//             setLoading(true)

//             const fileReader = new FileReader();
//             fileReader.readAsDataURL(file);
    
//             fileReader.onloadend = (e : ProgressEvent<FileReader>)=>{
//                 const result = e.target?.result;

//                 if(typeof result === 'string')
//                     setImgSrc(result);
//             }

//             fileReader.onerror = ()=>{
//                 console.error("Erro ao ler imagem")
//             }
            
//         } catch (error) {
//             console.error(error)
//         } finally{
//             setLoading(false)
//         }
//     }
//   return (
//     <div className='flex flex-col gap-8 p-6 md:flex-row'>
//     <div className='h-96 w-96'>
//         {
//             loading ?
//             (
//                 <div className='h-full w-full bg-slate-800 animate-pulse'/>
//             ):(
//                 <img
//                 src={imgSrc || '/images/placeholder.svg'}
//                 alt='Image do Concurso'
//                 className='h-full w-full object-cover'
//               />
//             )
//         }

//     </div>
//     <div>
//       <FormField
//         control={form.control}
//         name='img'
//         render={({ field }) => (
//           <FormItem className='my-2 max-w-64 md:w-full'>
//             <FormLabel className=''>Insira uma imagem:</FormLabel>
//             <FormControl>
//               <Input 
//                 onBlur={field.onBlur}
//               type='file' 
//               ref={field.ref} 
//               multiple={false} 
//               accept="image/png, image/jpeg, image/svg+xml"
//               onChange={(e)=>{
//                   const file = e.target?.files?.[0]
//                   if(file){
//                     field.onChange(file);
//                     parseImage(file);
//                 }
//               }}/>
//             </FormControl>
//             <FormMessage />
//           </FormItem>
//         )}
//       />

//     </div>
//   </div>
//   )
// }

// export default ImageInserter