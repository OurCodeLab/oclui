import React from 'react'
import { HiChartBar, HiUserGroup, HiCog, HiHome, HiSearch, HiTrash, HiBell, HiChevronDown, HiChevronLeft, HiChevronRight, HiCheck, HiCalendar, HiCube } from 'react-icons/hi'

const Icons = {
  ChartBarIcon: HiChartBar,
  UsersIcon: HiUserGroup,
  SettingsIcon: HiCog,
  HomeIcon: HiHome,
  SearchIcon: HiSearch,
  TrashIcon: HiTrash,
  BellIcon: HiBell,
  ChevronDownIcon: HiChevronDown,
  ChevronLeftIcon: HiChevronLeft,
  ChevronRightIcon: HiChevronRight,
  CheckIcon: HiCheck,
  CalendarIcon: HiCalendar,
  BoxIcon: HiCube,
  ChartLineIcon: HiChartBar,
}

export default {
  title: 'Icons/All Icons',
  parameters: { layout: 'padded' },
}

export const All = {
  render: () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Object.entries(Icons)
        .filter(([name]) => name.toLowerCase().includes('icon') || /solid|outline/i.test(name))
        .map(([name, Comp]) => (
          <div key={name} className="flex items-center gap-3 p-2 border rounded">
            <div className="w-8 h-8 text-foreground">
              {/* @ts-ignore */}
              <Comp className="w-8 h-8" />
            </div>
            <div className="text-xs text-muted-foreground">{name}</div>
          </div>
        ))}
    </div>
  ),
}
