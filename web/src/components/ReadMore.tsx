'use client'

import {useState, type ReactNode} from 'react'

/** On phones and tablets, long copy shows a short preview with a "Read more" button. Desktop shows it all. */
export function ReadMore({children, label = 'Read more'}: {children: ReactNode; label?: string}) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <div
        className={
          open
            ? ''
            : 'relative max-h-[440px] overflow-hidden after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-28 after:bg-gradient-to-t after:from-paper after:to-transparent lg:max-h-none lg:overflow-visible lg:after:hidden'
        }
      >
        {children}
      </div>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="link-underline mt-4 text-[17px] font-medium lg:hidden"
        >
          {label}
        </button>
      )}
    </div>
  )
}
