import { faPlus, faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import img1 from '../assets/poert1.png'
import img2 from '../assets/port2.png'
import img3 from '../assets/port3.png'
export default function Portfolio() {

  const arr = [img1,img2,img3,img1,img2,img3,]
  return (
    <>
      <div className='flex flex-col gap-5 justify-center items-center py-5'>
          <h1 className='uppercase text-slate-800 font-bold text-4xl'>portfolio component</h1>
        <div className='flex gap-3 items-center'>
          <div className='h-1 w-20 bg-slate-800'></div>
          <FontAwesomeIcon icon={faStar} className='text-slate-800' />
          <div className='h-1 w-20 bg-slate-800'></div>
        </div>
        <div className='py-5 custome-padding grid md:grid-cols-2 lg:grid-cols-3 gap-10 rounded-xl '>
          {arr.map((img,index) => <div className='relative overflow-hidden'>
            <img src={img} alt='img' className='w-full rounded-xl'/>
            <div className='absolute top-0 left-0 right-0 bottom-0 duration-200 flex justify-center items-center bg-teal-500/80 rounded-xl opacity-0 hover:opacity-100'>
              <FontAwesomeIcon icon={faPlus} className='text-white text-[100px]'/>
            </div>
          </div>)}
        </div>
      </div>

    </>
  )
}
