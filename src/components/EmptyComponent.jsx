import Lottie from 'lottie-react'
import json from '../Assets/json/Animation - 1710333220716.json'

const EmptyComponent = () => {
  return (
    <div className="py-10 bg-white empty-state">
        <div className="max-w-[400px] mx-auto">
          <Lottie animationData={json} width={"300"}/>
          <p className='text-center font-medium'>No record available</p>
        </div>
    </div>
  )
}

export default EmptyComponent