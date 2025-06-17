import { LucideIcon } from 'lucide-react'
import React, { useState, useEffect } from 'react'

interface DynamicIconProps {
  iconName: string // The name of the icon to load dynamically
  className?: string // Optional: Additional class names for styling
  style?: React.CSSProperties // Optional: Inline styles
}

const DynamicIcon: React.FC<DynamicIconProps> = ({
  iconName,
  className = '',
  style,
}) => {
  const [Icon, setIcon] = useState<LucideIcon | null>(null)

  useEffect(() => {
    const loadIcon = async () => {
      try {
        // Dynamically import all icons from lucide-react
        const icons = await import('lucide-react')

        // Set the icon based on the name
        const SelectedIcon = icons[iconName as keyof typeof icons] as
          | LucideIcon
          | undefined

        if (SelectedIcon) {
          setIcon(() => SelectedIcon)
        } else {
          console.error(`Icon "${iconName}" not found in lucide-react.`)
          setIcon(null) // Handle invalid icon names
        }
      } catch (error) {
        console.error('Error loading icon:', error)
        setIcon(null)
      }
    }

    loadIcon()
  }, [iconName])

  return Icon ? <Icon className={className} style={style} /> : null
}

export default DynamicIcon
