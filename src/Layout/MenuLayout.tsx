import { Icon } from '@chakra-ui/react';
import { Menu, Transition } from '@headlessui/react'
import React, { Fragment } from 'react'
import { BsThreeDots } from 'react-icons/bs';

const MenuLayout = ({children}) => {
  return (
    <Menu as="div" className="relative flex justify-end">
      <Menu.Button className="-m-1.5 flex items-center p-1.5">
        <span className="sr-only">Open user menu</span>
        <Icon as={BsThreeDots} w={5} h={5}/>
      </Menu.Button>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute min-h-max right-0 z-50 mt-2.5 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
          {children}
        </Menu.Items>
      </Transition>
  </Menu>
  )
}

export default MenuLayout;