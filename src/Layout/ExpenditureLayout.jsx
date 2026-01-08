import { Fragment, useState } from "react";
import { Dialog, Menu, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  BookOpenIcon,
  CalendarIcon,
  FolderIcon,
  HomeIcon,
  InboxStackIcon,
  UsersIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import ellipse from "../Assets/Ellipse.png";
import logo from "../Assets/logofin.png";
import { useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../redux/slices/authSlice";
import { MdOutlineApproval } from "react-icons/md";
import MenuDropDown from "./MenuDropDown";
import { adminNavigation } from "./DashboardLayout";
import { Avatar } from "@chakra-ui/react";

export const ExpenseNavigation = [
  { name: "Dashboard",
   href: "/expenditure", 
   icon: HomeIcon, 
   current: true 
  },
  { name: "Approval",
   href: "/expenditure-approval", 
   icon: MdOutlineApproval, 
   current: true 
  },
  {
    name: "Chart of Account",
    href: "/expenditure-head-management/0",
    icon: UsersIcon,
    current: false,
  },
  // {
  //   name: "Expense Amount",
  //   href: "/expense-amount",
  //   icon: FolderIcon,
  //   current: false,
  // },
  {
    name: "Vouching",
    href: "/vouching",
    icon: CalendarIcon,
    current: false,
  },
  {
    name: "Payable",
    href: "/payable",
    icon: InboxStackIcon,
    current: false,
  },
  {
    name: "Cashbook",
    href: "/cashbook",
    icon: InboxStackIcon,
    current: false,
  },
  {
    name: "Journal Voucher",
    href: "/journal-voucher",
    icon: BookOpenIcon,
    current: false,
  },
  {
    name: "Votebook",
    href: "/cash-votebook",
    icon: BookOpenIcon,
    current: false,
  }
];


function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const ExpenditureLayout = ({ children }) => {
  const router = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userType, setUserType] = useState("EO");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = useSelector((state) => state.auth.user);

  const logout = () => {
    dispatch(removeUser());
    navigate('/')
  }

  const userNavigation = [
    { name: "Your profile", href: "#", fn: "" },
    { name: "Sign out", href: "#", fn: logout },
  ];

  const hasMultipleRoles = () => {
    const hasRCO = user?.roles.includes('RCO');
    const hasBO = user?.roles.includes('BO');
    const hasAU = user?.roles.includes('AU');
    const hasEO = user?.roles.includes('EO');
    const hasFFR = user?.roles.includes('FFR');
    const hasADM = user?.roles.includes('ADM');
    const hasDOF = user?.roles.includes('DOF');
    const hasHOD = user?.roles.includes('HOD');
    const result = hasEO && (hasAU || hasFFR || hasADM || hasDOF || hasBO || hasRCO || hasHOD) ? true : hasEO ? false : null;

    return result;
  }

  return (
    <>
      <div>
        <Transition.Root show={sidebarOpen} as={Fragment}>
          <Dialog className="relative z-50 lg:hidden" onClose={setSidebarOpen}>
            <Transition.Child
              as={Fragment}
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div className="fixed inset-0 bg-gray-900/80" />
            </Transition.Child>

            <div className="fixed inset-0 flex">
              <Transition.Child
                as={Fragment}
                enter="transition ease-in-out duration-300 transform"
                enterFrom="-translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in-out duration-300 transform"
                leaveFrom="translate-x-0"
                leaveTo="-translate-x-full"
              >
                <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-in-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-300"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                      <button
                        type="button"
                        className="-m-2.5 p-2.5"
                        onClick={() => setSidebarOpen(false)}
                      >
                        <span className="sr-only">Close sidebar</span>
                        <XMarkIcon
                          className="h-6 w-6 text-white"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </Transition.Child>
                  {/* Sidebar component, swap this element with another sidebar if you like */}
                  <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4">
                    <div className="flex h-16 shrink-0 items-center">
                      <img
                        className="h-8 w-auto"
                        src={logo}
                        alt="Your Company"
                      />
                    </div>

                    <nav className="flex flex-1 flex-col">
                      <ul role="list" className="flex flex-1 flex-col gap-y-7">
                        <li>
                          <ul role="list" className="-mx-2 space-y-1">
                            {
                              hasMultipleRoles() ? 
                              <MenuDropDown 
                              adminNavigation={adminNavigation} 
                              roles={user.roles} 
                              userType={userType}
                              />:
                            ExpenseNavigation.map((item) => {
                              const isActive = router.pathname === item.href;
                              return (
                                <li key={item.name}>
                                  <a
                                    href={item.href}
                                    className={classNames(
                                      isActive
                                        ? "bg-green-700 text-white"
                                        : "text-gray-600 hover:text-white hover:bg-green-600",
                                      "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold"
                                    )}
                                  >
                                    <item.icon
                                      className={classNames(
                                        isActive
                                          ? "text-white"
                                          : "text-gray-600 group-hover:text-white",
                                        "h-6 w-6 shrink-0"
                                      )}
                                      aria-hidden="true"
                                    />
                                    {item.name}
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition.Root>

        {/* Static sidebar for desktop */}
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4">
            <div className="flex h-16 shrink-0 items-center">
              <img className="h-8 w-auto" src={logo} alt="Your Company" />
            </div>
            <div className="text-green-900">
              <p>Main Menu</p>
            </div>
            <nav className="flex flex-1 flex-col">
              <ul role="list" className="flex flex-1 flex-col gap-y-7">
                <li>
                  <ul role="list" className="-mx-2 space-y-3">
                    {
                    hasMultipleRoles() ? 
                      <MenuDropDown 
                      adminNavigation={adminNavigation} 
                      roles={user.roles}
                      userType={userType}
                      />
                    : ExpenseNavigation.map((item) => {
                      const isActive = router.pathname === item.href;
                      return (
                        <li key={item.name}>
                          <a
                            href={item.href}
                            className={classNames(
                              isActive
                                ? "bg-green-700 text-white"
                                : "text-gray-600 hover:text-white hover:bg-green-600",
                              "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold"
                            )}
                          >
                            <item.icon
                              className={classNames(
                                isActive
                                  ? "text-white"
                                  : "text-gray-500 group-hover:text-white",
                                "h-6 w-6 shrink-0"
                              )}
                              aria-hidden="true"
                            />
                            {item.name}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="lg:pl-72">
          <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
            <button
              type="button"
              className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className="flex flex-1 justify-end">
              <div className="flex justify-end">
                {/* Profile dropdown */}
                <Menu as="div" className="relative">
                  <Menu.Button className="-m-1.5 flex items-center p-1.5">
                    <span className="sr-only">Open user menu</span>
                    <Avatar name={`${user?.firstName} ${user?.lastname}`} size={"sm"}/>
                    {/* <img
                      className="h-8 w-8 rounded-full bg-gray-50"
                      src={ellipse}
                      alt="userphoto"
                    /> */}
                    <span className="hidden lg:flex lg:items-center">
                      <div className="">
                        <span
                          className="ml-4 text-sm font-semibold leading-6 text-gray-900"
                          aria-hidden="true"
                        >
                          {`${user?.firstName} ${user?.lastname}`}
                        </span>
                        <p lassName="font-medium text-sm">{user?.roleString}</p>
                      </div>
                      <ChevronDownIcon
                        className="ml-2 h-5 w-5 text-gray-400"
                        aria-hidden="true"
                      />
                    </span>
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
                    <Menu.Items className="absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                      {userNavigation.map((item) => (
                        <Menu.Item key={item.name}>
                          {({ active }) => (
                            <span
                              onClick={item.fn}
                              className={classNames(
                                active ? "bg-gray-50" : "",
                                "block px-3 py-1 text-sm leading-6 text-gray-900 cursor-pointer"
                              )}
                            >
                              {item.name}
                            </span>
                          )}
                        </Menu.Item>
                      ))}
                    </Menu.Items>
                  </Transition>
                </Menu>
              </div>
            </div>
          </div>
          <main className="py-4 bg-gray-50 min-h-screen">
            <div className="px-4 sm:px-6 lg:px-8">{children}</div>
          </main>
        </div>
      </div>
    </>
  );
};

export default ExpenditureLayout;
