import React from 'react'
import type { IconBaseProps } from 'react-icons'
import {
  HiChevronDown,
  HiChevronLeft,
  HiChevronRight,
  HiCheck,
  HiCalendar,
  HiChartBar,
  HiHome,
  HiSearch,
  HiTrash,
  HiBell,
  HiCube,
  HiUserGroup,
  HiCog,
  HiBatteryAlert,
  HiSignal,
} from 'react-icons/hi'

export interface IconProps {
  className?: string
  size?: number | string
  color?: string
}

export const ChartBarIcon = (props: IconProps & IconBaseProps) => <HiChartBar {...props} />
export const UsersIcon = (props: IconProps & IconBaseProps) => <HiUserGroup {...props} />
export const SettingsIcon = (props: IconProps & IconBaseProps) => <HiCog {...props} />
export const BatteryIcon = (props: IconProps & IconBaseProps) => <HiBatteryAlert {...props} />

export const HomeIcon = (props: IconProps & IconBaseProps) => <HiHome {...props} />
export const SearchIcon = (props: IconProps & IconBaseProps) => <HiSearch {...props} />
export const TrashIcon = (props: IconProps & IconBaseProps) => <HiTrash {...props} />
export const BellIcon = (props: IconProps & IconBaseProps) => <HiBell {...props} />
export const BoxIcon = (props: IconProps & IconBaseProps) => <HiCube {...props} />
export const SignalIcon = (props: IconProps & IconBaseProps) => <HiSignal {...props} />

export const ChartLineIcon = (props: IconProps & IconBaseProps) => <HiChartBar {...props} />
export const ChevronDownIcon = (props: IconProps & IconBaseProps) => <HiChevronDown {...props} />
export const ChevronLeftIcon = (props: IconProps & IconBaseProps) => <HiChevronLeft {...props} />
export const ChevronRightIcon = (props: IconProps & IconBaseProps) => <HiChevronRight {...props} />
export const CheckIcon = (props: IconProps & IconBaseProps) => <HiCheck {...props} />
export const CalendarIcon = (props: IconProps & IconBaseProps) => <HiCalendar {...props} />

export default {
  ChartBarIcon,
  UsersIcon,
  SettingsIcon,
  BatteryIcon,
  HomeIcon,
  SearchIcon,
  TrashIcon,
  BellIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckIcon,
  CalendarIcon,
  BoxIcon,
  SignalIcon,
  ChartLineIcon,
}