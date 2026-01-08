import { Button } from '@chakra-ui/react'
import { MdCheckCircle } from 'react-icons/md'

const SuccessScreen = () => {
  return (
    <div className="min-h-screen bg-grayBg flex items-center justify-center font-DaxlinePro">
      <div className="bg-white p-8 rounded-md shadow-sm w-full max-w-lg mx-4">
        <div className="flex flex-col items-center text-center">
          <MdCheckCircle className="text-[#117F00] w-20 h-20 mb-6" />
          <h2 className="text-2xl font-DaxlineProBold text-gray-700 mb-4">
            Account Successfully Profiled
          </h2>
          <p className="text-gray-600 mb-8">
            Please reach out to the admin to assign roles appropriately
          </p>
          <Button
            colorScheme="red"
            bg="green.500"
            size="lg"
            className="w-full max-w-xs text-white"
            _hover={{ bg: '#117F00' }}
          >
            Contact Adetutu at 08134637454
          </Button>
        </div>
      </div>
    </div>
  )
}

export default SuccessScreen;
