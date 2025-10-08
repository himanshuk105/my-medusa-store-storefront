"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { Text, clx, useToggleState } from "@medusajs/ui"
import { Fragment } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import { HttpTypes } from "@medusajs/types"

const SideMenuItems = {
  Home: "/",
  Products: "/store",
  "About Us": "/about",
  Contact: "/contact",
  Account: "/account",
  Cart: "/cart",
}

const SideMenu = ({ regions }: { regions: HttpTypes.StoreRegion[] | null }) => {
  const toggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center transition-all ease-out duration-200 focus:outline-none hover:text-[#CD7F32] p-2"
                >
                  <div className="flex flex-col gap-1">
                    <div className="w-6 h-0.5 bg-gray-700 transition-all"></div>
                    <div className="w-6 h-0.5 bg-gray-700 transition-all"></div>
                    <div className="w-6 h-0.5 bg-gray-700 transition-all"></div>
                  </div>
                </Popover.Button>
              </div>

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0"
                enterTo="opacity-100 backdrop-blur-2xl"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 backdrop-blur-2xl"
                leaveTo="opacity-0"
              >
                <PopoverPanel className="flex flex-col absolute w-full sm:w-80 h-[calc(100vh-1rem)] z-30 right-0 top-0 text-sm m-2">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-white shadow-2xl rounded-2xl justify-between p-6"
                  >
                    <div
                      className="flex justify-between items-center mb-8"
                      id="xmark"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#CD7F32] to-[#FFAC1C] rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">🥜</span>
                        </div>
                        <span className="font-bold text-gray-900">
                          KH Foods
                        </span>
                      </div>
                      <button
                        data-testid="close-menu-button"
                        onClick={close}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                      >
                        <XMark className="text-gray-700" />
                      </button>
                    </div>
                    <ul className="flex flex-col gap-4 items-start justify-start flex-1">
                      {Object.entries(SideMenuItems).map(([name, href]) => {
                        return (
                          <li key={name} className="w-full">
                            <LocalizedClientLink
                              href={href}
                              className="text-lg font-medium text-gray-700 hover:text-[#CD7F32] block py-3 px-4 rounded-lg hover:bg-orange-50 transition-all duration-200 w-full"
                              onClick={close}
                              data-testid={`${name
                                .toLowerCase()
                                .replace(/\s+/g, "-")}-link`}
                            >
                              {name}
                            </LocalizedClientLink>
                          </li>
                        )
                      })}
                    </ul>
                    <div className="flex flex-col gap-y-4 pt-6 border-t border-gray-200">
                      <div
                        className="flex justify-between items-center"
                        onMouseEnter={toggleState.open}
                        onMouseLeave={toggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={toggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150 text-gray-400",
                            toggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                      <Text className="text-xs text-gray-500 text-center">
                        © {new Date().getFullYear()} KH Foods. All rights
                        reserved.
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
