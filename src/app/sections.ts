import { lazy, type ComponentType } from 'react'

/**
 * The app's top-level sections. To add one: create a folder with a page
 * component and add an entry here. Nothing else needs to change.
 */
export interface AppSection {
  /** Also the first part of the URL: `#/course`. */
  id: string
  label: string
  icon: string
  /** `path` is whatever follows the section id in the URL. */
  Page: ComponentType<{ path: string[] }>
}

export const sections: AppSection[] = [
  { id: 'home', label: 'Today', icon: '◐', Page: lazy(() => import('@/home/HomePage')) },
  { id: 'course', label: 'Course', icon: '✦', Page: lazy(() => import('@/course/ui/CoursePage')) },
  { id: 'study', label: 'Study', icon: '▶', Page: lazy(() => import('@/study/StudyPage')) },
  { id: 'watch', label: 'Watch', icon: '◉', Page: lazy(() => import('@/watch/WatchPage')) },
  { id: 'lab', label: 'Lab', icon: '⚗', Page: lazy(() => import('@/sims/LabPage')) },
  { id: 'settings', label: 'Settings', icon: '⚙', Page: lazy(() => import('@/app/SettingsPage')) },
]

export const defaultSection = sections[0]
