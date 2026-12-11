import type { ComponentType } from 'react'
import { lazyWithReload } from '@/shared/lazy'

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
  { id: 'home', label: 'Today', icon: '◐', Page: lazyWithReload(() => import('@/home/HomePage')) },
  { id: 'course', label: 'Course', icon: '✦', Page: lazyWithReload(() => import('@/course/ui/CoursePage')) },
  { id: 'study', label: 'Study', icon: '▶', Page: lazyWithReload(() => import('@/study/StudyPage')) },
  { id: 'watch', label: 'Watch', icon: '◉', Page: lazyWithReload(() => import('@/watch/WatchPage')) },
  { id: 'lab', label: 'Lab', icon: '⚗', Page: lazyWithReload(() => import('@/sims/LabPage')) },
  { id: 'settings', label: 'Settings', icon: '⚙', Page: lazyWithReload(() => import('@/app/SettingsPage')) },
]

export const defaultSection = sections[0]
