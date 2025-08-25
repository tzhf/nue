interface MenuItem {
  title: string
  path: string
  icon?: string
  target?: string
  defaultOpen?: boolean
  children?: MenuItem[]
}

// type MenuChildItem = Omit<MenuItem, 'children'>
