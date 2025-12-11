import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import logo from "../assets/logo.png";

const navigation = [
  { name: "Home", href: "#", current: true },
  { name: "About", href: "#", current: false },
  { name: "Process", href: "#", current: false },
  { name: "Portfolio", href: "#", current: false },
  { name: "Blog", href: "#", current: false },
  { name: "Services", href: "#", current: false },
  { name: "Contact", href: "#", current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
  return (
    <Disclosure as="nav" className="bg-gray-100 fixed w-full top-0 z-50 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          <div className="flex sm:hidden">
            <DisclosureButton className="group inline-flex items-center justify-center rounded-md p-2 text-gray-800 hover:bg-gray-200">
              <Bars3Icon className="block size-6 group-data-open:hidden" />
              <XMarkIcon className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>

        
          <div className="flex items-center gap-3">
            <img src={logo} alt="logo" className="h-10 w-auto" />
            <h1 className="text-3xl font-bold">Brooklyn</h1>
          </div>

         
          <div className="hidden sm:flex space-x-6 ml-auto">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={classNames(
                  item.current
                    ? "text-black"
                    : "text-black hover:text-purple-600 hover:bg-gray-200",
                  "px-3 py-2 text-md font-medium rounded-md"
                )}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden bg-gray-100 shadow-inner">
        <div className="space-y-1 px-4 pb-4 pt-2">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-800 hover:bg-gray-200"
            >
              {item.name}
            </a>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
